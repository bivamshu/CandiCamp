
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ImagePlus,
  Upload,
  Trash2,
  Copy,
  RefreshCw,
  Image as ImageIcon,
  FolderOpen,
} from "lucide-react";

import {
  uploadCandidateMedia,
  listCandidateMedia,
  deleteCandidateMedia,
  type CandidateMediaItem,
  type MediaFolder,
} from "../lib/storage";

import "./MediaSection.css";

interface MediaSectionProps {
  candidateId: string;
}

const folders: { id: MediaFolder; label: string }[] = [
  { id: "portraits", label: "Portraits" },
  { id: "news", label: "News" },
  { id: "campaign", label: "Campaign" },
  { id: "banners", label: "Banners" },
];

export default function MediaSection({
  candidateId,
}: MediaSectionProps) {
  const [activeFolder, setActiveFolder] =
    useState<MediaFolder>("portraits");

  const [media, setMedia] = useState<CandidateMediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [deletingPath, setDeletingPath] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadMedia = useCallback(async () => {
    if (!candidateId) return;

    setLoading(true);
    setError("");

    try {
      const items = await listCandidateMedia(
        candidateId,
        activeFolder
      );

      setMedia(items);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not load media."
      );
    } finally {
      setLoading(false);
    }
  }, [candidateId, activeFolder]);

  useEffect(() => {
    void loadMedia();
  }, [loadMedia]);

  async function handleUpload(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    setUploading(true);
    setError("");
    setSuccess("");

    try {
      await uploadCandidateMedia(candidateId, activeFolder, file);

      setSuccess("Image uploaded successfully.");
      await loadMedia();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Upload failed."
      );
    } finally {
      setUploading(false);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  async function handleDelete(item: CandidateMediaItem) {
    const confirmed = window.confirm(
      `Delete "${item.name}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    setDeletingPath(item.path);
    setError("");
    setSuccess("");

    try {
      await deleteCandidateMedia(candidateId, item.path);

      setMedia((current) =>
        current.filter((mediaItem) => mediaItem.path !== item.path)
      );

      setSuccess("Image deleted successfully.");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not delete image."
      );
    } finally {
      setDeletingPath(null);
    }
  }

  async function handleCopy(url: string) {
    try {
      await navigator.clipboard.writeText(url);
      setSuccess("Image URL copied.");
    } catch {
      setError("Could not copy the image URL.");
    }
  }

  function formatFileSize(size: number | null) {
    if (size === null) return "Unknown size";
    if (size < 1024) return `${size} B`;
    if (size < 1024 * 1024) {
      return `${(size / 1024).toFixed(1)} KB`;
    }

    return `${(size / (1024 * 1024)).toFixed(2)} MB`;
  }

  return (
    <div className="media-section">
      <div className="media-heading">
        <div>
          <h2>Media Library</h2>
          <p>
            Upload, organize and manage images for this candidate.
          </p>
        </div>

        <button
          className="media-upload-button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
        >
          {uploading ? (
            <RefreshCw size={17} className="media-spin" />
          ) : (
            <Upload size={17} />
          )}
          {uploading ? "Uploading..." : "Upload image"}
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          hidden
          onChange={handleUpload}
        />
      </div>

      <div className="media-notice">
        <ImageIcon size={17} />
        <span>
          JPG, PNG, WebP and AVIF. Maximum file size: 10 MB.
        </span>
      </div>

      {error && (
        <div className="media-message media-error">{error}</div>
      )}

      {success && (
        <div className="media-message media-success">{success}</div>
      )}

      <div className="media-toolbar">
        <div className="media-folders">
          {folders.map((folder) => (
            <button
              key={folder.id}
              className={
                activeFolder === folder.id
                  ? "media-folder active"
                  : "media-folder"
              }
              onClick={() => {
                setActiveFolder(folder.id);
                setSuccess("");
                setError("");
              }}
            >
              <FolderOpen size={16} />
              {folder.label}
            </button>
          ))}
        </div>

        <button
          className="media-refresh-button"
          onClick={() => void loadMedia()}
          disabled={loading}
          title="Refresh media"
        >
          <RefreshCw
            size={16}
            className={loading ? "media-spin" : ""}
          />
          Refresh
        </button>
      </div>

      <div className="media-gallery-header">
        <div>
          <h3>
            {folders.find((folder) => folder.id === activeFolder)?.label}
          </h3>
          <p>
            {media.length} {media.length === 1 ? "image" : "images"}
          </p>
        </div>
      </div>

      {loading ? (
        <div className="media-empty">
          <RefreshCw size={25} className="media-spin" />
          <p>Loading images...</p>
        </div>
      ) : media.length === 0 ? (
        <div className="media-empty">
          <ImagePlus size={34} />
          <h3>No images yet</h3>
          <p>
            Upload an image to the {activeFolder} folder to get started.
          </p>
          <button
            className="media-upload-button"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload size={16} />
            Upload your first image
          </button>
        </div>
      ) : (
        <div className="media-grid">
          {media.map((item) => (
            <div className="media-card" key={item.path}>
              <div className="media-image-wrapper">
                <img
                  src={item.publicUrl}
                  alt={item.name}
                  loading="lazy"
                />
              </div>

              <div className="media-card-info">
                <p className="media-file-name" title={item.name}>
                  {item.name}
                </p>

                <span className="media-file-size">
                  {formatFileSize(item.size)}
                </span>

                <div className="media-card-actions">
                  <button
                    onClick={() => void handleCopy(item.publicUrl)}
                    title="Copy image URL"
                  >
                    <Copy size={15} />
                    Copy URL
                  </button>

                  <button
                    className="media-delete-button"
                    onClick={() => void handleDelete(item)}
                    disabled={deletingPath === item.path}
                    title="Delete image"
                  >
                    <Trash2 size={15} />
                    {deletingPath === item.path ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
