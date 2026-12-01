"use client";

import { useState } from "react";
import { urlFor } from "@/lib/sanity";

interface Painting {
  _id: string;
  title: string;
  slug: { current: string };
  image: { asset: { _ref: string } };
  description?: string;
  dimensions?: string;
}

export default function PaintingGallery({
  paintings,
  collectionTitle,
}: {
  paintings: Painting[];
  collectionTitle: string;
}) {
  const [selected, setSelected] = useState<Painting | null>(null);

  if (selected) {
    return (
      <div className="text-center">
        <img
          src={urlFor(selected.image).width(900).url()}
          alt={selected.title}
          className="border-double border-4 border-black inline-block max-w-full"
        />
        {selected.description && (
          <p className="mt-4 max-w-xl mx-auto">{selected.description}</p>
        )}
        {selected.dimensions && (
          <p className="mt-1 text-gray-500 text-sm">
            {selected.dimensions} inches
          </p>
        )}
        <p className="mt-6">
          <button
            onClick={() => setSelected(null)}
            className="text-blue-700 hover:underline cursor-pointer"
          >
            &larr; Back to {collectionTitle}
          </button>
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-6 justify-center">
      {paintings.map((painting) => (
        <button
          key={painting._id}
          onClick={() => setSelected(painting)}
          className="cursor-pointer group"
        >
          <img
            src={urlFor(painting.image).width(200).height(150).fit("crop").url()}
            alt={painting.title}
            title={painting.title}
            className="border-[6px] border-ridge border-[#545565] group-hover:opacity-80 transition-opacity"
          />
        </button>
      ))}
    </div>
  );
}
