import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ContentRepurpose — Auto-repurpose blog posts into social media content",
  description: "Transform your blog posts into Twitter threads, LinkedIn posts, and Instagram captions automatically. Schedule and publish with one click."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="90910039-6878-4a8d-b079-4bcae7d20b71"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
