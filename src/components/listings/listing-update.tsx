import { updateListing } from "@/src/lib/listings";

type ListingUpdateFormProps = {
  listing: {
    id: number;
    title: string;
    description: string | null;
    price: number | 0;
    creationDate: Date;
  };
};

export default function ListingUpdateForm(props: ListingUpdateFormProps) {
  return (
    <article className="mx-auto max-w-lg rounded-xl border bg-[#f0e5d8] p-6 text-gray-900 shadow-md">
      <h2 className="mb-6 text-2xl font-bold text-gray-900">Update Listing</h2>

      <form
        // null = no custom this context; listing.id is passed as the first argument to updateListing
        action={updateListing.bind(null, props.listing.id)}
        className="flex flex-col gap-4"
      >
        <div className="flex flex-col gap-1">
          <label htmlFor="title" className="font-medium text-gray-900">
            Title
          </label>
          <input
            id="title"
            name="title"
            defaultValue={props.listing.title}
            required
            className="rounded-md border border-gray-300 bg-[#f0e5d8] p-2 text-gray-900"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="price" className="font-medium text-gray-900">
            Price
          </label>
          <input
            id="price"
            name="price"
            defaultValue={props.listing.price}
            required
            className="rounded-md border border-gray-300 bg-[#f0e5d8] p-2 text-gray-900"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="description" className="font-medium text-gray-900">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            defaultValue={props.listing.description ?? ""}
            required
            rows={4}
            className="rounded-md border border-gray-300 bg-[#f0e5d8] p-2 text-gray-900"
          />
        </div>

        <button
          type="submit"
          className="rounded-md bg-blue-600 px-4 py-2 font-medium text-[#f0e5d8] hover:bg-blue-700"
        >
          Update Listing
        </button>
      </form>
    </article>
  );
}
