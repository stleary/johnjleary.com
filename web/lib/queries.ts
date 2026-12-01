import { client } from "./sanity";

export async function getSiteSettings() {
  return client.fetch(
    `*[_type == "siteSettings"][0]{
      authorName,
      tagline,
      siteDescription,
      headerPhotos,
      aboutText,
      paintingsIntro,
      contactEmail
    }`
  );
}

export async function getBooks() {
  return client.fetch(
    `*[_type == "book"] | order(order asc){
      _id,
      title,
      slug,
      coverImage,
      description,
      amazonUrl,
      order
    }`
  );
}

export async function getBook(slug: string) {
  return client.fetch(
    `*[_type == "book" && slug.current == $slug][0]{
      _id,
      title,
      slug,
      coverImage,
      description,
      amazonUrl
    }`,
    { slug }
  );
}

export async function getPaintingCollections() {
  return client.fetch(
    `*[_type == "paintingCollection"] | order(order asc){
      _id,
      title,
      slug,
      order,
      "paintingCount": count(*[_type == "painting" && references(^._id)])
    }`
  );
}

export async function getCollection(slug: string) {
  return client.fetch(
    `*[_type == "paintingCollection" && slug.current == $slug][0]{
      _id,
      title,
      slug,
      "paintings": *[_type == "painting" && references(^._id)] | order(order asc){
        _id,
        title,
        slug,
        image,
        description,
        dimensions
      }
    }`,
    { slug }
  );
}
