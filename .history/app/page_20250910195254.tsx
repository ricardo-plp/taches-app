"use client";
import Card from "..Card/components/Card";

export default function HomePage() {
  return (
    <main className="grid">
      <Card>
        <h1>Bienvenue 👋</h1>
        <p>
          Cette mini-application démontre une architecture{" "}
          <strong>Fullstack</strong> avec Next.js :
        </p>
        <ul>
          <li>
            Front-end avec pages <code>/</code> et <code>/tasks</code>
          </li>
          <li>Composants réutilisables (bouton, carte, formulaire)</li>
          <li>
            Back-end via <code>app/api/tasks</code> (GET/POST)
          </li>
          <li>Stockage en mémoire côté serveur</li>
        </ul>
        <p>
          Allez sur la page <a href="/tasks">Tâches</a> pour consulter et
          ajouter des éléments.
        </p>
      </Card>
    </main>
  );
}
