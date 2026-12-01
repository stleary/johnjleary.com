import Link from "next/link";

export default function Nav() {
  return (
    <nav className="bg-black text-[#ccaa00] flex gap-8 px-8 py-3 font-bold text-sm tracking-wide">
      <Link href="/" className="hover:text-yellow-300 transition-colors">
        BOOKS
      </Link>
      <Link
        href="/paintings"
        className="hover:text-yellow-300 transition-colors"
      >
        PAINTINGS
      </Link>
      <Link href="/about" className="hover:text-yellow-300 transition-colors">
        THE AUTHOR
      </Link>
    </nav>
  );
}
