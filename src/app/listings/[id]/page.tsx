import { connection } from "next/server";
import { notFound } from "next/navigation";
import { readListing } from "@/src/lib/listings";
import ListingRead from "@/src/components/listings/listing-read";

type ListingPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ListingPage(props: ListingPageProps) {
  await connection();

  const { id } = await props.params;

  const listing = await readListing(Number(id));

  if (!listing) {
    notFound();
  }

  return (
    <main className="p-6">
      <ListingRead listing={listing} />
    </main>
  );
}
