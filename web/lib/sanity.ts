import { createClient } from "next-sanity";
import { createImageUrlBuilder } from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";

export const client = createClient({
  projectId: "vfai4psn",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: true,
});

const builder = createImageUrlBuilder({
  projectId: "vfai4psn",
  dataset: "production",
});

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}
