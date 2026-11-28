
import { useEffect, useState } from "react";
import ContentSection from "./ContentSection";
import MediaSection from "./MediaSection";

import {
  LayoutDashboard,
  FileText,
  Image,
  MessageSquare,
  Users,
  Settings,
  Menu,
  X,
  LogOut,
  ChevronRight,
  Bell,
  Search,
  Plus,
  ArrowUpRight,
  Globe,
} from "lucide-react";

import { useAuth } from "../auth/AuthProvider";
import {
  getUserWorkspaces,
  type CandidateWorkspace,
} from "../lib/workspace";

import "./DashboardPage.css";

type DashboardSection =
  | "overview"
  | "content"
  | "media"
  | "contacts"
  | "team"
  | "settings";

const navigation: {
  id: DashboardSection;
  label: string;
  icon: typeof LayoutDashboard;
}[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "content", label: "Content", icon: FileText },
  { id: "media", label: "Media Library", icon: Image },
  { id: "contacts", label: "Contacts", icon: MessageSquare },
  { id: "team", label: "Team", icon: Users },
  { id: "settings", label: "Settings", icon: Settings },
];

const sectionTitles: Record<DashboardSection, string> = {
  overview: "Overview",
  content: "Content Management",
  media: "Media Library",
  contacts: "Contact Submissions",
  team: "Team Management",
  settings: "Website Settings",
};

export default function DashboardPage() {
  const { user, signOut } = useAuth();

  const [activeSection, setActiveSection] =
    useState<DashboardSection>("overview");

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  // Workspace state
  const [workspaces, setWorkspaces] = useState<CandidateWorkspace[]>([]);
  const [selectedWorkspaceId, setSelectedWorkspaceId] = useState("");
  const [isAgencyAdmin, setIsAgencyAdmin] = useState(false);
  const [workspaceLoading, setWorkspaceLoading] = useState(true);
  const [workspaceError, setWorkspaceError] = useState("");

  // Load the signed-in user's accessible workspaces.
  useEffect(() => {
    let isActive = true;

    async function loadWorkspaces() {
      if (!user) {
        setWorkspaces([]);
        setSelectedWorkspaceId("");
        setIsAgencyAdmin(false);
        setWorkspaceLoading(false);
        return;
      }

      setWorkspaceLoading(true);
      setWorkspaceError("");

      try {
        const access = await getUserWorkspaces(user.id);

        if (!isActive) return;

        setWorkspaces(access.workspaces);
        setIsAgencyAdmin(access.isAgencyAdmin);

        // Select the first available workspace by default.
        setSelectedWorkspaceId(
          access.workspaces[0]?.id ?? ""
        );
      } catch (error) {
        if (!isActive) return;

        console.error("Workspace loading failed:", error);

        setWorkspaceError(
          error instanceof Error
            ? error.message
            : "Could not load your workspaces."
        );
      } finally {
        if (isActive) {
          setWorkspaceLoading(false);
        }
      }
    }

    loadWorkspaces();

    return () => {
      isActive = false;
    };
  }, [user?.id]);

  const selectedWorkspace =
    workspaces.find(
      (workspace) => workspace.id === selectedWorkspaceId
    ) ?? null;

  const roleLabel = selectedWorkspace
    ? selectedWorkspace.role === "agency_admin"
      ? "Agency administrator"
      : selectedWorkspace.role === "candidate_admin"
        ? "Candidate administrator"
        : "Editor"
    : "";

  async function handleLogout() {
    setLoggingOut(true);

    try {
      await signOut();
      window.location.href = "/login";
    } catch (error) {
      console.error("Logout failed:", error);
      setLoggingOut(false);
    }
  }

  function navigateTo(section: DashboardSection) {
    setActiveSection(section);
    setSidebarOpen(false);
  }

  const initials =
    user?.email?.charAt(0).toUpperCase() ?? "A";

  return (
    <div className="dashboard-shell">
      {sidebarOpen && (
        <button
          className="dashboard-overlay"
          aria-label="Close navigation"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`dashboard-sidebar ${
          sidebarOpen ? "dashboard-sidebar-open" : ""
        }`}
      >
        <div className="dashboard-brand">
          <div className="dashboard-brand-mark">C</div>

          <div>
            <strong>CandiCamp</strong>
            <span>CAMPAIGN PLATFORM</span>
          </div>

          <button
            className="dashboard-mobile-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={19} />
          </button>
        </div>

        {/* Workspace selector */}
        <div className="dashboard-workspace">
          <div className="dashboard-workspace-icon">
            {selectedWorkspace?.name.charAt(0).toUpperCase() ?? "C"}
          </div>

          <div className="dashboard-workspace-info">
            {workspaceLoading ? (
              <>
                <strong>Loading workspace...</strong>
                <span>Please wait</span>
              </>
            ) : selectedWorkspace ? (
              <>
                <strong>{selectedWorkspace.name}</strong>
                <span>
                  {selectedWorkspace.party || "Candidate workspace"}
                </span>
              </>
            ) : (
              <>
                <strong>No workspace</strong>
                <span>No candidate assigned</span>
              </>
            )}
          </div>

          <ChevronRight size={16} />
        </div>

        {/* Show a selector only when the user has multiple workspaces. */}
        {workspaces.length > 1 && (
          <div style={{ padding: "0 12px 12px" }}>
            <label
              htmlFor="workspace-selector"
              style={{
                display: "block",
                fontSize: "11px",
                marginBottom: "6px",
                opacity: 0.7,
              }}
            >
              SWITCH WORKSPACE
            </label>

            <select
              id="workspace-selector"
              value={selectedWorkspaceId}
              onChange={(event) =>
                setSelectedWorkspaceId(event.target.value)
              }
              style={{
                width: "100%",
                padding: "9px",
                borderRadius: "6px",
                border: "1px solid var(--border, #ddd)",
                background: "var(--surface, #fff)",
                color: "inherit",
                fontSize: "12px",
              }}
            >
              {workspaces.map((workspace) => (
                <option key={workspace.id} value={workspace.id}>
                  {workspace.name}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="dashboard-nav-label">WORKSPACE</div>

        <nav className="dashboard-nav">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;

            return (
              <button
                key={item.id}
                className={`dashboard-nav-item ${
                  active ? "dashboard-nav-active" : ""
                }`}
                onClick={() => navigateTo(item.id)}
              >
                <Icon size={18} strokeWidth={1.8} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="dashboard-sidebar-bottom">
          <div className="dashboard-help-card">
            <div className="dashboard-help-icon">
              <Globe size={18} />
            </div>

            <strong>Public website</strong>

            <p>
              Your candidate website is separate from this workspace.
            </p>

            <a href="/" target="_blank" rel="noreferrer">
              View website <ArrowUpRight size={14} />
            </a>
          </div>

          <button
            className="dashboard-logout"
            onClick={handleLogout}
            disabled={loggingOut}
          >
            <LogOut size={18} />

            <span>
              {loggingOut ? "Logging out..." : "Log out"}
            </span>
          </button>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-topbar">
          <div className="dashboard-topbar-left">
            <button
              className="dashboard-menu-button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={21} />
            </button>

            <div className="dashboard-breadcrumb">
              <span>Workspace</span>
              <ChevronRight size={15} />
              <strong>{sectionTitles[activeSection]}</strong>
            </div>
          </div>

          <div className="dashboard-topbar-right">
            <button
              className="dashboard-icon-button"
              aria-label="Search"
              title="Search (coming soon)"
              disabled
            >
              <Search size={18} />
            </button>

            <button
              className="dashboard-icon-button"
              aria-label="Notifications"
              title="Notifications (coming soon)"
              disabled
            >
              <Bell size={18} />
            </button>

            <div className="dashboard-account">
              <div className="dashboard-avatar">{initials}</div>

              <div className="dashboard-account-info">
                <strong>{user?.email ?? "Account"}</strong>
                <span>Signed in</span>
              </div>
            </div>
          </div>
        </header>

        <div className="dashboard-content">
          <div className="dashboard-page-heading">
            <div>
              <p className="dashboard-eyebrow">
                CANDICAMP WORKSPACE
              </p>

              <h1>{sectionTitles[activeSection]}</h1>

              <p className="dashboard-page-description">
                {activeSection === "overview"
                  ? selectedWorkspace
                    ? `Manage ${selectedWorkspace.name}'s digital campaign from one place.`
                    : "Manage your candidate's digital campaign from one place."
                  : `Manage your campaign ${sectionTitles[
                      activeSection
                    ].toLowerCase()}.`}
              </p>
            </div>

            {activeSection === "overview" && (
              <button
                className="dashboard-primary-button"
                onClick={() => navigateTo("content")}
              >
                <Plus size={17} />
                Manage content
              </button>
            )}
          </div>

          {/* Workspace loading and error states */}
          {workspaceLoading && (
            <div className="dashboard-panel" style={{ padding: "24px" }}>
              Loading your candidate workspaces...
            </div>
          )}

          {!workspaceLoading && workspaceError && (
            <div
              className="dashboard-panel"
              style={{
                padding: "24px",
                border: "1px solid #d97757",
              }}
            >
              <h2>Unable to load workspaces</h2>
              <p>{workspaceError}</p>
              <button
                className="dashboard-secondary-button"
                onClick={() => window.location.reload()}
              >
                Try again
              </button>
            </div>
          )}

          {!workspaceLoading &&
            !workspaceError &&
            workspaces.length === 0 && (
              <div className="dashboard-panel" style={{ padding: "24px" }}>
                <h2>No candidate workspace assigned</h2>
                <p>
                  Your account is signed in, but it does not currently
                  have access to a candidate workspace.
                  Please contact your agency administrator.
                </p>
              </div>
            )}

          {!workspaceLoading &&
            !workspaceError &&
            selectedWorkspace && (
              <>
                {/* Workspace information */}
                <section
                  className="dashboard-panel"
                  style={{
                    padding: "18px 22px",
                    marginBottom: "24px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "12px",
                    }}
                  >
                    <div>
                      <p className="dashboard-eyebrow">
                        ACTIVE CANDIDATE
                      </p>
                      <h2 style={{ margin: "4px 0" }}>
                        {selectedWorkspace.name}
                      </h2>
                      <p style={{ margin: 0 }}>
                        {[
                          selectedWorkspace.party,
                          selectedWorkspace.constituency,
                        ]
                          .filter(Boolean)
                          .join(" · ") || "Candidate workspace"}
                      </p>
                    </div>

                    <div>
                        <span className="dashboard-coming-soon">
                            {isAgencyAdmin
                                ? "AGENCY ADMINISTRATOR"
                                : roleLabel.toUpperCase()}
                        </span>
                    </div>
                  </div>
                </section>

                {activeSection === "overview" ? (
                    <OverviewSection onNavigate={navigateTo} />
                    ) : activeSection === "content" ? (
                    <ContentSection
                        candidateId={selectedWorkspace.id}
                        role={selectedWorkspace.role}
                    />
                    ) : activeSection === "media" ? (
                    <MediaSection candidateId={selectedWorkspace.id} />
                    ) : (
                    <PlaceholderSection
                        section={activeSection}
                        onBack={() => navigateTo("overview")}
                    />
                    )}
              </>
            )}
        </div>
      </main>
    </div>
  );
}

/* Dashboard overview */

function OverviewSection({
  onNavigate,
}: {
  onNavigate: (section: DashboardSection) => void;
}) {
  const stats = [
    {
      label: "Published updates",
      value: "—",
      note: "Content data not connected",
      icon: FileText,
    },
    {
      label: "Media files",
      value: "—",
      note: "Storage data not connected",
      icon: Image,
    },
    {
      label: "New messages",
      value: "—",
      note: "Contact data not connected",
      icon: MessageSquare,
    },
    {
      label: "Team members",
      value: "—",
      note: "Membership data not connected",
      icon: Users,
    },
  ];

  return (
    <>
      <section className="dashboard-stats">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <article
              className="dashboard-stat-card"
              key={stat.label}
            >
              <div className="dashboard-stat-top">
                <span>{stat.label}</span>
                <Icon size={19} />
              </div>

              <strong className="dashboard-stat-value">
                {stat.value}
              </strong>

              <p>{stat.note}</p>
            </article>
          );
        })}
      </section>

      <section className="dashboard-overview-grid">
        <article className="dashboard-panel dashboard-activity-panel">
          <div className="dashboard-panel-heading">
            <div>
              <h2>Campaign activity</h2>
              <p>Your latest workspace activity will appear here.</p>
            </div>

            <span className="dashboard-panel-icon">
              <LayoutDashboard size={19} />
            </span>
          </div>

          <div className="dashboard-empty-state">
            <div className="dashboard-empty-icon">
              <FileText size={23} />
            </div>

            <h3>Your workspace is ready</h3>

            <p>
              Once you publish updates, upload media and receive
              contact submissions, activity will appear here.
            </p>
          </div>
        </article>

        <article className="dashboard-panel dashboard-quick-panel">
          <div className="dashboard-panel-heading">
            <div>
              <h2>Quick actions</h2>
              <p>Common campaign management tasks.</p>
            </div>
          </div>

          <QuickAction
            icon={FileText}
            title="Manage content"
            description="Create and edit campaign updates"
            onClick={() => onNavigate("content")}
          />

          <QuickAction
            icon={Image}
            title="Open media library"
            description="Manage campaign images"
            onClick={() => onNavigate("media")}
          />

          <QuickAction
            icon={Users}
            title="Manage your team"
            description="Review workspace membership"
            onClick={() => onNavigate("team")}
          />
        </article>
      </section>

      <section className="dashboard-notice">
        <div className="dashboard-notice-icon">
          <Settings size={19} />
        </div>

        <div>
          <strong>Dashboard foundation</strong>

          <p>
            This is the initial workspace layout. Live statistics,
            content management and team permissions will be connected
            in the next development stages.
          </p>
        </div>
      </section>
    </>
  );
}

/* Reusable quick action */

function QuickAction({
  icon: Icon,
  title,
  description,
  onClick,
}: {
  icon: typeof FileText;
  title: string;
  description: string;
  onClick: () => void;
}) {
  return (
    <button
      className="dashboard-quick-action"
      onClick={onClick}
    >
      <span className="dashboard-quick-icon">
        <Icon size={18} />
      </span>

      <span className="dashboard-quick-text">
        <strong>{title}</strong>
        <small>{description}</small>
      </span>

      <ChevronRight size={17} />
    </button>
  );
}

/* Placeholder sections */

function PlaceholderSection({
  section,
  onBack,
}: {
  section: DashboardSection;
  onBack: () => void;
}) {
  const descriptions: Record<DashboardSection, string> = {
    overview: "",
    content:
      "Create, edit and publish candidate updates and priorities.",
    media:
      "Upload and organize portraits, banners and campaign images.",
    contacts:
      "Review messages submitted through the public candidate website.",
    team:
      "Manage candidate workspace members and their access levels.",
    settings:
      "Configure candidate website details and public information.",
  };

  return (
    <section className="dashboard-panel dashboard-placeholder">
      <div className="dashboard-placeholder-icon">
        {section === "content" && <FileText size={25} />}
        {section === "media" && <Image size={25} />}
        {section === "contacts" && <MessageSquare size={25} />}
        {section === "team" && <Users size={25} />}
        {section === "settings" && <Settings size={25} />}
      </div>

      <h2>{sectionTitles[section]}</h2>

      <p>{descriptions[section]}</p>

      <span className="dashboard-coming-soon">
        UNDER DEVELOPMENT
      </span>

      <button
        className="dashboard-secondary-button"
        onClick={onBack}
      >
        Return to overview
      </button>
    </section>
  );
}
