"use client";

import { useEffect, useState } from "react";
import { urlFor } from "@/lib/sanity";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";

interface HeaderProps {
  authorName: string;
  tagline: string;
  headerPhotos?: { asset: SanityImageSource }[];
}

export default function Header({
  authorName,
  tagline,
  headerPhotos,
}: HeaderProps) {
  const [currentPhoto, setCurrentPhoto] = useState(0);

  useEffect(() => {
    if (!headerPhotos?.length) return;
    const interval = setInterval(() => {
      setCurrentPhoto((prev) => (prev + 1) % headerPhotos.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [headerPhotos]);

  return (
    <header className="bg-[#EAEDD6] p-5 flex items-center gap-8">
      {headerPhotos?.length ? (
        <div className="w-[200px] h-[200px] shrink-0 border-4 border-ridge bg-white p-1">
          <img
            src={urlFor(headerPhotos[currentPhoto].asset).width(400).url()}
            alt={authorName}
            className="w-full h-full object-cover"
          />
        </div>
      ) : null}
      <div className="font-serif">
        <h1 className="text-4xl font-bold">{authorName}</h1>
        <h3 className="text-xl mt-2">{tagline}</h3>
      </div>
    </header>
  );
}
