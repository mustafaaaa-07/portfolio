import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { SiteShell } from "./components/SiteShell";
import "./globals.css";

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#141E27",
};

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;

  return {
    metadataBase: new URL(origin),
    title: {
      default: "Mustafa Rana — Engineering signals, models & machines",
      template: "%s — Mustafa Rana",
    },
    description:
      "Engineering portfolio of Mustafa Rana: aerodynamics, fluid systems, machine learning, experiments, and physical design.",
    applicationName: "Mustafa Rana Portfolio",
    authors: [{ name: "Mustafa Rana" }],
    creator: "Mustafa Rana",
    openGraph: {
      type: "website",
      url: origin,
      siteName: "Mustafa Rana Portfolio",
      title: "Mustafa Rana — Mechanical Engineering portfolio",
      description: "Experiments, models and machines—connected by the signals running through them.",
      images: [{ url: `${origin}/og.png`, width: 1731, height: 909, alt: "Mustafa Rana — Mechanical Engineering portfolio" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Mustafa Rana — Engineering signals, models & machines",
      description: "Experiments, models and machines—connected by the signals running through them.",
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
