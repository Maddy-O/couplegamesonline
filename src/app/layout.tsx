import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Velvet Vault",
  description: "Online games for naughty couples",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-background text-on-surface font-body selection:bg-primary-container selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
