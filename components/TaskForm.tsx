"use client";

import React, { useState } from "react";
import Button from "./Button";

export default function TaskForm({ onCreated }: { onCreated?: () => void }) {
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!title.trim()) {
      setError("Le titre est requis.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title }),
      });
      if (!res.ok) throw new Error("Erreur réseau");
      setTitle("");
      onCreated?.();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid"
      style={{ gridTemplateColumns: "1fr auto", gap: "12px" }}
    >
      <input
        className="input"
        placeholder="Ajouter une tâche…"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <Button type="submit" disabled={loading}>
        {loading ? "Ajout…" : "Ajouter"}
      </Button>
      {error && (
        <div
          className="small"
          style={{ gridColumn: "1 / -1", color: "#fca5a5" }}
        >
          {error}
        </div>
      )}
    </form>
  );
}
