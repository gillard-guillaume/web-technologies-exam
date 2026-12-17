import Link from "next/link";

type ListingItemProps = {
  listing: {
    id: number;
    title: string;
    description: string | null;
    price: number | 0;
    creationDate: Date;
  };
};

export default function ListingItem(props: ListingItemProps) {
  return (
    <article className="rounded-xl border border-gray-200 bg-[#f0e5d8] p-5 text-gray-900 shadow-sm hover:shadow-md">
      <h2 className="mb-2 text-xl font-bold text-gray-900">
        <Link
          href={`/books/${props.listing.id}`}
          className="hover:text-blue-600"
        >
          {props.listing.title}
        </Link>
      </h2>

      <p className="mb-2 text-sm text-gray-600">Price: {props.listing.price}</p>

      <p className="mb-3 text-xs text-gray-400">
        Added on: {props.listing.creationDate.toLocaleDateString("en-GB")}
      </p>

      <p className="line-clamp-3 text-sm text-gray-700">
        {props.listing.description}
      </p>
    </article>
  );
}
