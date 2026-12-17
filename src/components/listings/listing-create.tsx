import { createListing } from "@/src/lib/listings";

export default function ListingCreateForm() {
  return (
    <div className="mx-auto max-w-lg rounded-xl border bg-[#f0e5d8] p-6 text-gray-900 shadow-md">
      <h2 className="mb-6 text-2xl font-bold text-gray-900">Create a book</h2>

      <form action={createListing} className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="title" className="font-medium text-gray-900">
            Title
          </label>
          <input
            id="title"
            name="title"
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
            required
            rows={4}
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
            required
            className="rounded-md border border-gray-300 bg-[#f0e5d8] p-2 text-gray-900"
          />
        </div>

        <button
          type="submit"
          className="rounded-md bg-blue-600 px-4 py-2 font-medium text-[#f0e5d8] hover:bg-blue-700"
        >
          Create book
        </button>
      </form>
    </div>
  );
}
