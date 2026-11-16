import type { Metadata } from "next";
import { googleSans, urbanist } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "SION Admin Dashboard",
  description: "Administrative dashboard for SION emergency response and management platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${googleSans.variable} ${urbanist.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-primary-text">
        {children}
      </body>
    </html>
  );
}
