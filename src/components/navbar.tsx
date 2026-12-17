import Link from "next/link";

export default async function NavBar() {
  return (
    <nav className="bg-[#001F3F] text-[#F0E5D8] shadow-md">
      <div className="mx-auto flex items-center justify-between px-6 py-5">
        <div className="flex items-center gap-12">
          <Link href="/" className="text-2xl font-bold tracking-tight">
            Add-A-Zone
          </Link>
        </div>
      </div>
    </nav>
  );
}
