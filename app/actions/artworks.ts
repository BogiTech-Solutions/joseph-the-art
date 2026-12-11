"use server";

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


export async function createArtwork(input: Artwork): Promise<Artwork> {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    throw new Error("Unauthorized");
  }

  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not configured");
  }

  if (!input.image_url.startsWith("https://res.cloudinary.com/")) {
    throw new Error("Invalid Cloudinary image URL");
  }

  const sql = neon(process.env.DATABASE_URL);

  const [created] = await sql`
    INSERT INTO artworks (title, description, image_url)
    VALUES (${input.title.trim()}, ${input.description.trim()}, ${input.image_url.trim()})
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

