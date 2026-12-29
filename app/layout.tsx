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
  },
  twitter: {
    card: "summary_large_image",
    title: "Motivv — Say what you’re working on",
    description:
      "Start a focus block on a project. Motivv keeps distractions out while you work, then tells you plainly what you got done.",
  },
  other: {
    "theme-color": "#F6F4F0",
  },
  icons: {
    icon: {
      url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' fill='none'%3E%3Cpath d='M6 27V14.5C6 8.7 10.5 4 16 4s10 4.7 10 10.5V27' stroke='%235B4FFF' stroke-width='2.2' stroke-linecap='round'/%3E%3Cpath d='M11.5 27V16.2c0-2.7 2-4.8 4.5-4.8s4.5 2.1 4.5 4.8V27' stroke='%235B4FFF' stroke-width='2.2' stroke-linecap='round'/%3E%3C/svg%3E",
      type: "image/svg+xml",
    },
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
