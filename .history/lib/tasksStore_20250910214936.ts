export type Task = {
  id: string;
  title: string;
  done: boolean;
  createdAt: number;
};

let tasks: Task[] = [
  {
    id: "1",
    title: "Découvrir Next.js",
    done: false,
    createdAt: Date.now() - 86400000,
  },
  {
    id: "2",
    title: "Créer une API REST",
    done: false,
    createdAt: Date.now() - 3600000,
  },
];

export function listTasks(): Task[] {
  return [...tasks].sort((a, b) => b.createdAt - a.createdAt);
}

export function addTask(title: string): Task {
  const t: Task = {
    id: Math.random().toString(36).slice(2),
    title,
    done: false,
    createdAt: Date.now(),
  };
  tasks.unshift(t);
  return t;
}
