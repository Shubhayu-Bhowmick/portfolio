import type { Metadata, Viewport } from "next";
import "./globals.css";

const description =
  "Shubhayu Bhowmick is an AI engineer in India who builds AI tools that check their own work: OpenDes, Model Canary, Still True and 8 Frames.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.shubhayu.in"),
  title: {
    default: "Shubhayu Bhowmick, AI engineer",
    template: "%s | Shubhayu Bhowmick",
  },
  description,
  openGraph: {
    type: "website",
    siteName: "Shubhayu Bhowmick",
    title: "Shubhayu Bhowmick, AI engineer",
    description,
    url: "/",
  },
  twitter: { card: "summary_large_image", creator: "@kinda_shub" },
  icons: { icon: "/icon.jpeg", apple: "/icon.jpeg" },
};

export const viewport: Viewport = {
  themeColor: "#0e100f",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-night font-sans text-light">{children}</body>
    </html>
  );
}
