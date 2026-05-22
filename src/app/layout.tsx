import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "TAD Agency — Tourisme d'Affaires Durable | Bassin d'Arcachon",
  description: "Agence de tourisme d'affaires durable. Séminaires, team building et événements écoresponsables sur le Bassin d'Arcachon et le Val de Leyre.",
  keywords: "tourisme affaires durable, séminaire Bassin Arcachon, team building écoresponsable, événement entreprise durable, Nouvelle-Aquitaine",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-screen flex flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
