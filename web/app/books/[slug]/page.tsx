import Link from "next/link";
import { getBook } from "@/lib/queries";
import { urlFor } from "@/lib/sanity";
import { notFound } from "next/navigation";

export default async function BookPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const book = await getBook(slug);

  if (!book) return notFound();

  return (
    <div className="max-w-2xl mx-auto font-serif">
      <div className="text-center mb-6">
        {book.coverImage && (
          <img
            src={urlFor(book.coverImage).width(400).url()}
            alt={book.title}
            className="border-double border-4 border-black inline-block"
          />
        )}
      </div>

      {book.amazonUrl && (
        <p className="text-center text-lg mb-6">
          <a
            href={book.amazonUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 hover:underline font-bold"
          >
            Buy from Amazon
          </a>
        </p>
      )}

      {book.description && (
        <div className="text-base leading-relaxed whitespace-pre-line">
          {book.description}
        </div>
      )}

      <p className="mt-8 text-center">
        <Link href="/" className="text-blue-700 hover:underline">
          &larr; Back to Books
        </Link>
      </p>
    </div>
  );
}
