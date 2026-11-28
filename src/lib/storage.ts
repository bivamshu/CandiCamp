
import { supabase } from "./supabase";

export type MediaFolder =
  | "portraits"
  | "news"
  | "campaign"
  | "banners";

const BUCKET_NAME = "candidate-media";
const MAX_FILE_SIZE = 10 * 1024 * 1024;

const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
];

export interface CandidateMediaItem {
  name: string;
  path: string;
  publicUrl: string;
  createdAt: string | null;
  size: number | null;
}

interface UploadResult {
  path: string;
  publicUrl: string;
}

export async function uploadCandidateMedia(
  candidateId: string,
  folder: MediaFolder,
  file: File
): Promise<UploadResult> {
  if (!candidateId) {
    throw new Error("Candidate ID is required.");
  }

  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new Error("Unsupported file type. Use JPG, PNG, WebP or AVIF.");
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new Error("File size cannot exceed 10 MB.");
  }

  const extension = file.type.split("/")[1].replace("jpeg", "jpg");
  const fileName = `${crypto.randomUUID()}.${extension}`;
  const filePath = `${candidateId}/${folder}/${fileName}`;

  const { data, error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(filePath, file, {
      cacheControl: "3600",
      contentType: file.type,
      upsert: false,
    });

  if (error) {
    throw new Error(`Upload failed: ${error.message}`);
  }

  const publicUrl = getCandidateMediaUrl(data.path);

  return {
    path: data.path,
    publicUrl,
  };
}

export function getCandidateMediaUrl(path: string): string {
  const { data } = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(path);

  return data.publicUrl;
}

export async function deleteCandidateMedia(
  candidateId: string,
  path: string
): Promise<void> {
  if (!candidateId || !path.startsWith(`${candidateId}/`)) {
    throw new Error("Invalid candidate media path.");
  }

  const { error } = await supabase.storage
    .from(BUCKET_NAME)
    .remove([path]);

  if (error) {
    throw new Error(`Delete failed: ${error.message}`);
  }
}

export async function listCandidateMedia(
  candidateId: string,
  folder: MediaFolder
): Promise<CandidateMediaItem[]> {
  if (!candidateId) {
    throw new Error("Candidate ID is required.");
  }

  const folderPath = `${candidateId}/${folder}`;

  const { data, error } = await supabase.storage
    .from(BUCKET_NAME)
    .list(folderPath, {
      limit: 100,
      sortBy: {
        column: "created_at",
        order: "desc",
      },
    });

  if (error) {
    throw new Error(`Could not load media: ${error.message}`);
  }

  return (data ?? [])
    .filter((item) => item.name && !item.name.startsWith("."))
    .map((item) => {
      const path = `${folderPath}/${item.name}`;

      return {
        name: item.name,
        path,
        publicUrl: getCandidateMediaUrl(path),
        createdAt: item.created_at ?? null,
        size: item.metadata?.size ?? null,
      };
    });
}
