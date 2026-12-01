import Link from "next/link";
import { getBooks } from "@/lib/queries";
import { urlFor } from "@/lib/sanity";

export default async function HomePage() {
  const books = await getBooks();

  return (
    <div className="flex flex-wrap justify-center gap-8 py-4">
      {books?.map(
        (book: {
          _id: string;
          title: string;
          slug: { current: string };
          coverImage?: { asset: { _ref: string } };
        }) => (
          <Link
            key={book._id}
            href={`/books/${book.slug.current}`}
            className="group text-center w-[180px]"
          >
            {book.coverImage && (
              <img
                src={urlFor(book.coverImage).width(300).url()}
                alt={book.title}
                className="border-double border-4 border-black group-hover:opacity-80 transition-opacity"
              />
            )}
            <p className="mt-2 text-sm leading-tight">{book.title}</p>
          </Link>
        )
      )}
    </div>
  );
}
