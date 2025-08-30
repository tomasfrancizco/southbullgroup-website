import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SouthBull Uruguay",
  description: "SouthBull Uruguay - Premium Angus Beef",
  icons: {
    icon: [{ url: "/sb-logo.jpeg", type: "image/png", sizes: "32x32" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} antialiased bg-gray-100`}>
        {children}
      </body>
    </html>
  );
}
