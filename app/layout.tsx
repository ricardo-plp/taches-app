import "./globals.css";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mini-App Tâches | Next.js Fullstack",
  description: "Cas pratique architecture fullstack (Next.js)",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        <div className="container">
          <nav className="nav">
            <Link href="/">Accueil</Link>
            <Link href="/tasks">Tâches</Link>
          </nav>
          {children}
          <footer style={{ marginTop: 32 }} className="small">
            Exemple éducatif Next.js (App Router) — stockage en mémoire côté
            serveur.
          </footer>
        </div>
      </body>
    </html>
  );
}
