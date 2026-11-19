
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Génération Entrepreneurs – Family Academy",
    template: "%s | Family Academy",
  },
  description:
    "Apprendre aujourd'hui. Entreprendre demain. Une académie familiale pour développer la confiance, l'intelligence financière, la créativité et l'esprit entrepreneurial des enfants.",
  applicationName: "Family Academy",
  authors: [{ name: "Génération Entrepreneurs" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
