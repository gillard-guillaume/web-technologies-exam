import { connection } from "next/server";
import Link from "next/link";

import { getListings } from "@/src/lib/listings";
import ListingItem from "@/src/components/listings/listing-item";

export default async function HomePage() {
  await connection();
  const listings = await getListings();

  const sortedListings = listings.sort(
    (a, b) => b.creationDate.getTime() - a.creationDate.getTime(),
  );

  return (
    <main className="mx-auto max-w-5xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Welcomme to Add-A-Zone</h1>

        <Link
          href="/listings/new"
          className="rounded-md bg-blue-600 px-4 py-2 text-[#f0e5d8] hover:bg-blue-700"
        >
          Create an Add
        </Link>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sortedListings.map((listing) => (
          <ListingItem key={listings.id} listing={listing} />
        ))}
      </section>
    </main>
  );
}
