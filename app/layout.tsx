import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chat IA",
  description: "An chat app with AI integration",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body cz-shortcut-listen="true">{children}</body>
    </html>
  );
}
