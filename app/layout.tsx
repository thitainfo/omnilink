import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OmniLink — Staffing & Recruitment Agency",
  description:
    "OmniLink connects top-tier talent with leading organizations. Our tailored staffing solutions streamline the hiring process, saving you time and resources.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
