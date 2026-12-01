import Link from "next/link";
import { getSiteSettings, getPaintingCollections } from "@/lib/queries";

export default async function PaintingsPage() {
  const [settings, collections] = await Promise.all([
    getSiteSettings(),
    getPaintingCollections(),
  ]);

  return (
    <div className="max-w-2xl mx-auto">
      {settings?.paintingsIntro && (
        <p className="mb-8 leading-relaxed">{settings.paintingsIntro}</p>
      )}

      <div className="space-y-2">
        {collections?.map(
          (col: {
            _id: string;
            title: string;
            slug: { current: string };
            paintingCount: number;
          }) => (
            <div key={col._id}>
              <Link
                href={`/paintings/${col.slug.current}`}
                className="text-blue-700 hover:underline"
              >
                {col.title}
              </Link>
              <span className="text-gray-500 text-sm ml-2">
                ({col.paintingCount})
              </span>
            </div>
          )
        )}
      </div>

      <p className="mt-8 text-xs text-gray-500">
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
