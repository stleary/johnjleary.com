import { getSiteSettings } from "@/lib/queries";
import { PortableText } from "next-sanity";

export default async function AboutPage() {
  const settings = await getSiteSettings();

  return (
    <div className="max-w-2xl mx-auto font-serif prose prose-sm">
      {settings?.aboutText ? (
        <PortableText value={settings.aboutText} />
      ) : (
        <p>About content coming soon.</p>
      )}
    </div>
  );
}
