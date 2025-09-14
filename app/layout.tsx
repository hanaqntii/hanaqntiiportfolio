import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], display: "optional" });

export const metadata: Metadata = {
  metadataBase: new URL("https://hanaghanati.com"),
  title: { default: "Hana Ghanati", template: "%s · Hana Ghanati" },
  description: "Portfolio",
  openGraph: {
    title: "Hana Ghanati",
    description: "Portfolio",
    url: "https://hanaghanati.com",
    siteName: "Hana Ghanati",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link
  rel="preload"
  as="font"
  href="/fonts/MaterialSymbolsOutlined.ttf"
  type="font/ttf"
  crossOrigin=""
/>
      </head>
      <body className={`${inter.className} min-h-screen bg-white text-neutral-900 antialiased`}>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 bg-black text-white px-3 py-1 rounded"
        >
          Skip to content
        </a>

        <div className="mx-auto max-w-full w-full">{children}</div>

        <footer className="fixed bottom-0 inset-x-0 border-t border-neutral-200 bg-white/80 backdrop-blur">
          <div className="mx-auto max-w-6xl px-4 py-3 text-sm text-neutral-500 flex gap-6">
            <p>Privacy</p><p>Terms</p><p>Settings</p>
          </div>
        </footer>
      </body>
    </html>
  );
}