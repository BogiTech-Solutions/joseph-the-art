"use server";
import crypto from "crypto";
import { neon } from "@neondatabase/serverless";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export interface CreateArtworkInput {
  title: string;
  description: string;
  imageUrl: string;
}

export interface Artwork {
  id: number;
  title: string;
  description: string;
  image_url: string;
  created_at: string;
}


export async function createArtwork(input: CreateArtworkInput): Promise<Artwork> {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    throw new Error("Unauthorized");
  }

  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not configured");
  }

  if (!input.imageUrl.startsWith("https://res.cloudinary.com/")) {
    throw new Error("Invalid Cloudinary image URL");
  }

  const sql = neon(process.env.DATABASE_URL);

  const [created] = await sql`
    INSERT INTO artworks (title, description, image_url)
    VALUES (${input.title.trim()}, ${input.description.trim()}, ${input.imageUrl.trim()})
    RETURNING id, title, description, image_url
  `;

  revalidatePath("/");
  return created as Artwork;
}


export async function getArtworks(): Promise<Artwork[]> {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not configured");
  }

  const sql = neon(process.env.DATABASE_URL);
  const rows = await sql`
    SELECT id, title, description, image_url, created_at
    FROM artworks
    ORDER BY created_at DESC, id DESC
  `;

  return rows.map((row) => ({
    id: Number(row.id),
    title: String(row.title),
    description: String(row.description),
    image_url: String(row.image_url),
    created_at: String(row.created_at),
  }));
}

function extractCloudinaryPublicId(imageUrl: string): string | null {
  try {
    const parsed = new URL(imageUrl);
    // Example pathname: /<cloud_name>/image/upload/v123456789/artist-portfolio/abc.jpg
    const match = parsed.pathname.match(/\/image\/upload\/(?:v\d+\/)?(.+)\.[^.]+$/);
    return match ? decodeURIComponent(match[1]) : null;
  } catch {
    return null;
  }
}

async function destroyCloudinaryImage(imageUrl: string): Promise<void> {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    return;
  }

  const publicId = extractCloudinaryPublicId(imageUrl);
  if (!publicId) {
    return;
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const signatureBase = `public_id=${publicId}&timestamp=${timestamp}${apiSecret}`;
  const signature = crypto
    .createHash("sha1")
    .update(signatureBase)
    .digest("hex");

  const body = new URLSearchParams({
    public_id: publicId,
    api_key: apiKey,
    timestamp: String(timestamp),
    signature,
  });

  await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/destroy`,
    {
      method: "POST",
      body,
    }
  );
}

export async function deleteArtwork(id: number): Promise<{ deletedId: number }> {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    throw new Error("Unauthorized");
  }

  if (!Number.isInteger(id) || id <= 0) {
    throw new Error("Invalid artwork id");
  }

  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not configured");
  }

  const sql = neon(process.env.DATABASE_URL);

  const [deleted] = await sql`
    DELETE FROM artworks
    WHERE id = ${id}
    RETURNING id, image_url
  `;

  if (!deleted) {
    throw new Error("Artwork not found");
  }

  // Optional: also remove the file from Cloudinary if server API credentials are set
  await destroyCloudinaryImage(String(deleted.image_url));

  revalidatePath("/");
  revalidatePath("/admin");

  return { deletedId: Number(deleted.id) };
}

