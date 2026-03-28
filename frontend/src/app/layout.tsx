import type { Metadata } from "next";
import type { ReactNode } from "react";

import "@/app/globals.css";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Full Stack Architecture Demo",
  description:
    "A simple split frontend/backend demo using Next.js and Spring Boot."
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-6 lg:px-8">
          <SiteHeader />
          <main className="flex-1 py-10">{children}</main>
        </div>
      </body>
    </html>
  );
}
