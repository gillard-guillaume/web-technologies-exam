"use server";

import { eq } from "drizzle-orm";
import { cacheTag, updateTag } from "next/cache";

import { db } from "@/src/db";
import { listingsTable } from "@/src/db/schema";
import { redirect } from "next/navigation";

// GET LISTINGS
export async function getListings() {
  "use cache";
  cacheTag("listingCache");

  return await db.select().from(listingsTable);
}

// CREATE LISTINGS
export async function createListing(formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const price = formData.get("price") as string;

  const result = await db.insert(listingsTable).values({
    title,
    description,
    price,
    creationDate: new Date(),
  });

  updateTag("listingCache");
  redirect("/");
}

// READ LISTINGS
export async function readListing(id: number) {
  const result = await db
    .select()
    .from(listingsTable)
    .where(eq(listingsTable.id, id));

  return result[0] ?? null;
}

// UPDATE LISTINGS
export async function updateListing(id: number, formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const price = formData.get("price") as string;

  const result = await db
    .update(listingsTable)
    .set({
      title,
      description,
      price,
    })
    .where(eq(listingsTable.id, id));

  updateTag("listingCache");
  redirect("/");
}

// DELETE LISTINGS
export async function deleteListing(id: number) {
  await db.delete(listingsTable).where(eq(listingsTable.id, id));

  updateTag("listingCache");

  redirect("/");
}
