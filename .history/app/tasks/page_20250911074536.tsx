"use client";

import React, { useEffect, useState } from "react";
import Card from "@/components/Card";
import TaskForm from "@/components/TaskForm";

type Task = { id: string; title: string; done: boolean; createdAt: number };

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  async function load() {
    setError(null);
    try {
      const res = await fetch("/api/tasks", { cache: "no-store" });
      if (!res.ok) throw new Error("Erreur réseau");
      const json = await res.json();
      setTasks(json.data);
    } catch (e: any) {
      setError(e.message);
    }
  }

  useEffect(() => {
    load();
  }, [refreshKey]);

  return (
    <main className="grid">
      <Card>
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h1>Mes tâches</h1>
          <button className="btn" onClick={() => setRefreshKey((k) => k + 1)}>
            Rafraîchir
          </button>
        </header>

        <div style={{ marginTop: 16 }}>
          <TaskForm onCreated={() => setRefreshKey((k) => k + 1)} />
        </div>

        {error && <p style={{ color: "#fca5a5" }}>Erreur : {error}</p>}
        {!tasks && !error && <p className="small">Chargement…</p>}

        {tasks && (
          <div className="list" style={{ marginTop: 16 }}>
            {tasks.length === 0 && (
              <p className="small">Aucune tâche pour le moment.</p>
            )}
            {tasks.map((t) => (
              <div key={t.id} className="task">
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <span style={{ opacity: 0.6 }}>#</span>
                  <span>{t.title}</span>
                </div>
                <time className="small">
                  {new Date(t.createdAt).toLocaleString("fr-FR")}
                </time>
              </div>
            ))}
          </div>
        )}
      </Card>
    </main>
  );
}
