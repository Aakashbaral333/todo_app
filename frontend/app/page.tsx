"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Task = { todo_id: number; description: string; completed: boolean };

const API = `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000"}/todos`;

export default function HomePage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(API)
      .then((res) => {
        if (!res.ok) throw new Error("Could not load tasks");
        return res.json();
      })
      .then((rows: Task[]) => setTasks(rows.sort((a, b) => b.todo_id - a.todo_id)))
      .catch((err: Error) => setError(err.message));
  }, []);

  return (
    <main className="flex min-h-dvh items-start justify-center bg-muted/40 p-3 sm:items-center sm:p-6">
      <Card className="w-full max-w-md shadow-md">
        <CardHeader className="space-y-3 p-4">
          <CardTitle className="text-lg">To-do list</CardTitle>
        </CardHeader>
        <CardContent className="px-4 pb-4">
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          <ul className="divide-y">
            {tasks.map((task) => (
              <li key={task.todo_id} className="wrap-break-word py-2 text-sm">
                {task.description}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </main>
  );
}
