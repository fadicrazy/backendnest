import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
});

export const metadata: Metadata = {
  title: "DriveElite | Premium 3D Car Rental",
  description: "Experience premium car rentals with our interactive 3D platform. Book luxury, sports, and electric vehicles instantly.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${orbitron.variable} antialiased min-h-screen bg-background text-foreground`}
      >
        <Toaster position="top-right" />
        {children}
      </body>
    </html>
  );
}
