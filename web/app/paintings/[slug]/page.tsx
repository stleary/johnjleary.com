import Link from "next/link";
import { getCollection } from "@/lib/queries";
import { notFound } from "next/navigation";
import PaintingGallery from "./PaintingGallery";

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = await getCollection(slug);

  if (!collection) return notFound();

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">{collection.title}</h2>

      <PaintingGallery paintings={collection.paintings} collectionTitle={collection.title} />

      <div className="mt-8">
        <Link href="/paintings" className="text-blue-700 hover:underline">
          &larr; All Collections
        </Link>
      </div>

      <p className="mt-6 text-xs text-gray-500">
        Paintings by John J Leary are licensed under a{" "}
        <a
          href="http://creativecommons.org/licenses/by-nc-nd/3.0/"
          className="underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          Creative Commons Attribution-NonCommercial-NoDerivs 3.0 Unported
          License
        </a>
        .
      </p>
    </div>
  );
}
