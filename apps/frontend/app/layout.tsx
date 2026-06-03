import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hako",
  description: "Hako es una aplicación de importaciones de figuras",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
