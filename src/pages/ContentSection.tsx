
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { FileText, Plus, Pencil, X, RefreshCw } from "lucide-react";
import { supabase } from "../lib/supabase";
import type { CandidateWorkspace } from "../lib/workspace";
import "./ContentSection.css";

interface UpdateRecord {
  id: string;
  candidate_id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string | null;
  content: string | null;
  image_url: string | null;
  status: string;
  created_at: string;
  updated_at: string;
}

interface ContentSectionProps {
  candidateId: string;
  role: CandidateWorkspace["role"];
}

interface UpdateForm {
  title: string;
  category: string;
  excerpt: string;
  content: string;
  image_url: string;
}

const emptyForm: UpdateForm = {
  title: "",
  category: "General",
  excerpt: "",
  content: "",
  image_url: "",
};

function createSlug(title: string) {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function ContentSection({
  candidateId,
  role,
}: ContentSectionProps) {
  const [updates, setUpdates] = useState<UpdateRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusChangingId, setStatusChangingId] = useState<string | null>(
    null
  );
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<UpdateForm>(emptyForm);

  const canManagePublication =
    role === "agency_admin" || role === "candidate_admin";

  const canEditPublished = canManagePublication;

  const loadUpdates = useCallback(async () => {
    setLoading(true);
    setError("");

    const { data, error: fetchError } = await supabase
      .from("updates")
      .select(
        "id, candidate_id, title, slug, category, excerpt, content, image_url, status, created_at, updated_at"
      )
      .eq("candidate_id", candidateId)
      .order("created_at", { ascending: false });

    if (fetchError) {
      setError(fetchError.message);
      setUpdates([]);
    } else {
      setUpdates((data ?? []) as UpdateRecord[]);
    }

    setLoading(false);
  }, [candidateId]);

  useEffect(() => {
    loadUpdates();
  }, [loadUpdates]);

  function updateField(field: keyof UpdateForm, value: string) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function startNewUpdate() {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setSuccess("");
    setShowForm(true);
  }

  function startEditing(update: UpdateRecord) {
    setEditingId(update.id);
    setForm({
      title: update.title,
      category: update.category,
      excerpt: update.excerpt ?? "",
      content: update.content ?? "",
      image_url: update.image_url ?? "",
    });
    setError("");
    setSuccess("");
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
    setError("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.title.trim()) {
      setError("Please enter a title.");
      return;
    }

    const slug = createSlug(form.title);

    if (!slug) {
      setError("Please enter a valid title.");
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    const payload = {
      title: form.title.trim(),
      slug,
      category: form.category.trim() || "General",
      excerpt: form.excerpt.trim() || null,
      content: form.content.trim() || null,
      image_url: form.image_url.trim() || null,
    };

    try {
      if (editingId) {
        const { error: updateError } = await supabase
          .from("updates")
          .update(payload)
          .eq("id", editingId)
          .eq("candidate_id", candidateId);

        if (updateError) {
          throw updateError;
        }

        setSuccess("Update saved successfully.");
      } else {
        const { error: insertError } = await supabase
          .from("updates")
          .insert({
            candidate_id: candidateId,
            ...payload,
            status: "draft",
          });

        if (insertError) {
          throw insertError;
        }

        setSuccess("Draft created successfully.");
      }

      await loadUpdates();
      closeForm();

      setSuccess(
        editingId
          ? "Update saved successfully."
          : "Draft created successfully."
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while saving."
      );
    } finally {
      setSaving(false);
    }
  }

  async function changeUpdateStatus(
    update: UpdateRecord,
    newStatus: "draft" | "published" | "archived"
  ) {
    if (!canManagePublication) {
      setError("You do not have permission to change publication status.");
      return;
    }

    const actionLabels: Record<string, string> = {
      published: "publish",
      draft: "move back to draft",
      archived: "archive",
    };

    const action = actionLabels[newStatus];

    const confirmed = window.confirm(
      `Are you sure you want to ${action} "${update.title}"?`
    );

    if (!confirmed) {
      return;
    }

    setStatusChangingId(update.id);
    setError("");
    setSuccess("");

    try {
      const { error: statusError } = await supabase.rpc(
        "set_update_status",
        {
          target_update_id: update.id,
          new_status: newStatus,
        }
      );

      if (statusError) {
        throw statusError;
      }

      await loadUpdates();

      const successMessages: Record<string, string> = {
        published: "Update published successfully.",
        draft: "Update moved back to drafts.",
        archived: "Update archived successfully.",
      };

      setSuccess(successMessages[newStatus]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to change the update status."
      );
    } finally {
      setStatusChangingId(null);
    }
  }

  return (
    <div className="content-section">
      <div className="content-toolbar">
        <div>
          <h2>Candidate updates</h2>
          <p>
            Create and manage news, announcements and campaign updates.
          </p>
        </div>

        <div className="content-toolbar-actions">
          <button
            className="content-secondary-button"
            onClick={loadUpdates}
            disabled={loading}
            type="button"
          >
            <RefreshCw size={16} />
            Refresh
          </button>

          <button
            className="content-primary-button"
            onClick={startNewUpdate}
            type="button"
          >
            <Plus size={17} />
            New update
          </button>
        </div>
      </div>

      {error && !showForm && (
        <div className="content-message content-error">{error}</div>
      )}

      {success && (
        <div className="content-message content-success">{success}</div>
      )}

      {showForm && (
        <section className="content-editor">
          <div className="content-editor-heading">
            <div>
              <h3>{editingId ? "Edit update" : "Create new update"}</h3>
              <p>
                {editingId
                  ? "Update the information below."
                  : "New updates are saved as drafts."}
              </p>
            </div>

            <button
              className="content-close-button"
              onClick={closeForm}
              type="button"
              aria-label="Close editor"
            >
              <X size={19} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <label>
              Title *
              <input
                value={form.title}
                onChange={(event) =>
                  updateField("title", event.target.value)
                }
                placeholder="Enter update title"
                required
              />
            </label>

            <label>
              Category
              <input
                value={form.category}
                onChange={(event) =>
                  updateField("category", event.target.value)
                }
                placeholder="General"
              />
            </label>

            <label>
              Short excerpt
              <textarea
                value={form.excerpt}
                onChange={(event) =>
                  updateField("excerpt", event.target.value)
                }
                placeholder="A short summary of this update"
                rows={3}
              />
            </label>

            <label>
              Full content
              <textarea
                value={form.content}
                onChange={(event) =>
                  updateField("content", event.target.value)
                }
                placeholder="Write the full update here"
                rows={8}
              />
            </label>

            <label>
              Featured image URL
              <input
                type="url"
                value={form.image_url}
                onChange={(event) =>
                  updateField("image_url", event.target.value)
                }
                placeholder="https://..."
              />
            </label>

            {error && (
              <div className="content-message content-error">{error}</div>
            )}

            <div className="content-form-actions">
              <button
                className="content-secondary-button"
                type="button"
                onClick={closeForm}
                disabled={saving}
              >
                Cancel
              </button>

              <button
                className="content-primary-button"
                type="submit"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save draft"}
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="content-list">
        <div className="content-list-heading">
          <h3>All updates</h3>
          <span>{updates.length} total</span>
        </div>

        {loading ? (
          <div className="content-empty">Loading candidate updates...</div>
        ) : updates.length === 0 ? (
          <div className="content-empty">
            <FileText size={30} />
            <h3>No updates yet</h3>
            <p>Create your first candidate update to get started.</p>
            <button
              className="content-primary-button"
              onClick={startNewUpdate}
              type="button"
            >
              <Plus size={16} />
              Create first update
            </button>
          </div>
        ) : (
          <div className="content-update-list">
            {updates.map((update) => {
              const canEdit =
                update.status === "draft" || canEditPublished;

              const isChanging = statusChangingId === update.id;

              return (
                <article className="content-update-card" key={update.id}>
                  <div className="content-update-icon">
                    <FileText size={20} />
                  </div>

                  <div className="content-update-details">
                    <div className="content-update-meta">
                      <span>{update.category}</span>
                      <span
                        className={`content-status content-status-${update.status}`}
                      >
                        {update.status}
                      </span>
                    </div>

                    <h4>{update.title}</h4>

                    <p>{update.excerpt || "No excerpt provided."}</p>

                    <small>
                      Created{" "}
                      {new Date(update.created_at).toLocaleDateString()}
                    </small>
                  </div>

                  <div className="content-update-actions">
                    {canEdit && (
                      <button
                        className="content-edit-button"
                        onClick={() => startEditing(update)}
                        type="button"
                        aria-label={`Edit ${update.title}`}
                      >
                        <Pencil size={16} />
                        Edit
                      </button>
                    )}

                    {canManagePublication && (
                      <div className="content-status-actions">
                        {update.status === "draft" && (
                          <button
                            className="content-primary-button"
                            onClick={() =>
                              changeUpdateStatus(update, "published")
                            }
                            type="button"
                            disabled={isChanging}
                          >
                            {isChanging ? "Updating..." : "Publish"}
                          </button>
                        )}

                        {update.status === "published" && (
                          <>
                            <button
                              className="content-secondary-button"
                              onClick={() =>
                                changeUpdateStatus(update, "draft")
                              }
                              type="button"
                              disabled={isChanging}
                            >
                              {isChanging ? "Updating..." : "Unpublish"}
                            </button>

                            <button
                              className="content-secondary-button"
                              onClick={() =>
                                changeUpdateStatus(update, "archived")
                              }
                              type="button"
                              disabled={isChanging}
                            >
                              Archive
                            </button>
                          </>
                        )}

                        {update.status === "archived" && (
                          <button
                            className="content-secondary-button"
                            onClick={() =>
                              changeUpdateStatus(update, "draft")
                            }
                            type="button"
                            disabled={isChanging}
                          >
                            {isChanging ? "Updating..." : "Restore to draft"}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
