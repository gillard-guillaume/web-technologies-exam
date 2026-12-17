import { connection } from "next/server";
import { notFound } from "next/navigation";
import { readListing } from "@/src/lib/listings";
import ListingUpdateForm from "@/src/components/listings/listing-update";

type EditListPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditListingPage(props: EditListPageProps) {
  await connection();

  const { id } = await props.params;

  const book = await readListing(Number(id));

  if (!book) {
    notFound();
  }

  return (
    <main className="p-6">
      <ListingUpdateForm listing={listing} />
    </main>
  );
}
