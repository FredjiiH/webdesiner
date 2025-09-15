import type { Metadata } from "next";
import { DM_Sans, Spectral } from "next/font/google";
import "./globals.css";

const primarySans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-primary",
  display: "swap",
});

const secondarySerif = Spectral({
  subsets: ["latin"],
  variable: "--font-secondary",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cellcolabs Design Prototype",
  description:
    "Scandinavian minimal home experience guiding users into Cellcolabs Clinical.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${primarySans.variable} ${secondarySerif.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
