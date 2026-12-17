import Link from "next/link";
import ListingDelete from "./listing-delete";

type ListingReadFormProps = {
  listing: {
    id: number;
    title: string;
    description: string | null;
    price: number | 0;
    creationDate: Date;
  };
};

export default function ListingRead(props: ListingReadFormProps) {
  return (
    <article className="mx-auto max-w-2xl rounded-xl border border-gray-200 bg-[#f0e5d8] p-6 text-gray-900 shadow-md">
      <h1 className="mb-4 text-3xl font-bold text-gray-900">
        {props.listing.title}
      </h1>

      <p className="mb-2 text-gray-600">Price: {props.listing.price}</p>

      <p className="mb-6 text-sm text-gray-400">
        Added on: {props.listing.creationDate.toLocaleDateString("en-GB")}
      </p>

      <div className="mb-6">
        <h2 className="mb-2 text-lg font-semibold text-gray-900">
          Description
        </h2>
        <p className="whitespace-pre-line text-gray-700">
          {props.listing.description}
        </p>
      </div>

      <div className="flex gap-3">
        <Link
          href={`/listings/${props.listing.id}/edit`}
          className="rounded-md bg-blue-600 px-4 py-2 text-[#f0e5d8] hover:bg-blue-700"
        >
          Edit
        </Link>

        <ListingDelete listingId={props.listing.id} />
      </div>
    </article>
  );
}
