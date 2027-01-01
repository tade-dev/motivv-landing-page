import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const allo = localFont({
  src: "../public/fonts/AlloVariable.ttf",
  variable: "--font-allo",
  display: "swap",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Motivv — Say what you’re working on",
  description:
    "Start a focus block on a project. Motivv keeps distractions out while you work, then tells you plainly what you got done.",
  metadataBase: new URL("https://motivv.xyz"),
  openGraph: {
    title: "Motivv — Say what you’re working on",
    description:
      "Start a focus block on a project. Motivv keeps distractions out while you work, then tells you plainly what you got done.",
    url: "https://motivv.xyz",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Motivv" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Motivv — Say what you’re working on",
    description:
      "Start a focus block on a project. Motivv keeps distractions out while you work, then tells you plainly what you got done.",
    images: ["/og.png"],
  },
  manifest: "/site.webmanifest",
  other: {
    "theme-color": "#F6F4F0",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={allo.variable}>
      <body>{children}</body>
    </html>
  );
}
