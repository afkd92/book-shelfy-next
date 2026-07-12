import type { Metadata } from "next";
import Providers from "./providers";
import Header from "@/components/modules/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "book shelfy",
  description: "書籍の発売日・巻数を管理するアプリ",
    manifest: "/manifest.json",
  icons: {
    icon: "/favicon.svg",
    apple: "./app-logo.png"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>
        <Providers>
          <Header />
          {children}
        </Providers>
      </body>
    </html>
  );
}
