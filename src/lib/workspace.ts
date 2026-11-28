import { supabase } from "./supabase";

export type CandidateRole =
  | "candidate_admin"
  | "editor";

export interface CandidateWorkspace {
  id: string;
  slug: string;
  name: string;
  party: string | null;
  constituency: string | null;
  status: string;
  theme_name: "rsp" | "rpp";
  role: CandidateRole | "agency_admin";
}

interface MembershipRow {
  candidate_id: string;
  role: CandidateRole;
}

interface CandidateRow {
  id: string;
  slug: string;
  name: string;
  party: string | null;
  constituency: string | null;
  status: string;
  theme_name: "rsp" | "rpp";
}

export interface WorkspaceAccess {
  isAgencyAdmin: boolean;
  workspaces: CandidateWorkspace[];
}

export async function getUserWorkspaces(
  userId: string
): Promise<WorkspaceAccess> {
  // Check whether this user is an agency administrator.
  const { data: adminRecord, error: adminError } = await supabase
    .from("agency_admins")
    .select("user_id")
    .eq("user_id", userId)
    .maybeSingle();

  if (adminError) {
    throw new Error(
      `Could not verify agency access: ${adminError.message}`
    );
  }

  const isAgencyAdmin = Boolean(adminRecord);

  // Load the user's candidate memberships.
  const { data: memberships, error: membershipError } =
    await supabase
      .from("candidate_memberships")
      .select("candidate_id, role")
      .eq("user_id", userId);

  if (membershipError) {
    throw new Error(
      `Could not load candidate memberships: ${membershipError.message}`
    );
  }

  const membershipRows = (memberships ?? []) as MembershipRow[];

  // RLS determines which candidate records this user can access.
  const { data: candidates, error: candidateError } = await supabase
    .from("candidates")
    .select(
      "id, slug, name, party, constituency, status, theme_name"
    )
    .order("name", { ascending: true });

  if (candidateError) {
    throw new Error(
      `Could not load candidate workspaces: ${candidateError.message}`
    );
  }

  const candidateRows = (candidates ?? []) as CandidateRow[];

  const roleByCandidate = new Map(
    membershipRows.map((membership) => [
      membership.candidate_id,
      membership.role,
    ])
  );

  const accessibleCandidates = isAgencyAdmin
  ? candidateRows
  : candidateRows.filter((candidate) =>
      roleByCandidate.has(candidate.id)
    );

  const workspaces: CandidateWorkspace[] = accessibleCandidates.map(
    (candidate) => ({
      ...candidate,
      role: isAgencyAdmin
        ? "agency_admin"
        : roleByCandidate.get(candidate.id) ?? "editor",
    })
  );

  return {
    isAgencyAdmin,
    workspaces,
  };
}