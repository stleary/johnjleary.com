import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getSiteSettings } from "@/lib/queries";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    title: settings?.authorName
      ? `${settings.authorName} - ${settings.tagline}`
      : "Stories of Ireland",
    description:
      settings?.siteDescription ||
      "The writings and paintings of John J Leary",
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();

  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#202c1f]">
        <div className="max-w-[982px] mx-auto w-full bg-white border-double border-2 border-black">
          <Header
            authorName={settings?.authorName || "John J. Leary"}
            tagline={settings?.tagline || "Stories Based on Irish History"}
            headerPhotos={settings?.headerPhotos}
          />
          <Nav />
          <main className="p-6 min-h-[600px]">{children}</main>
          <Footer email={settings?.contactEmail} />
        </div>
      </body>
    </html>
  );
}
