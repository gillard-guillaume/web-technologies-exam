import { deleteListing } from "@/src/lib/listings";

type ListingDeleteProps = {
  listingId: number;
};

export default function ListingDelete(props: ListingDeleteProps) {
  return (
    <form action={deleteListing.bind(null, props.listingId)}>
      <button
        type="submit"
        className="rounded-md bg-red-600 px-4 py-2 text-[#f0e5d8] hover:bg-red-700"
      >
        Delete Add
      </button>
    </form>
  );
}
