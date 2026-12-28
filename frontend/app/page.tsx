"use client";

import { ChangeEvent, FocusEvent, FormEvent, KeyboardEvent, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Pencil, Plus, Trash2 } from "lucide-react";

type Task = { todo_id: number; description: string; completed: boolean };
type Filter = "all" | "active" | "done";

// Change this if your server uses another port or path
const API = "http://localhost:5000/todos";
const FILTERS: Filter[] = ["all", "active", "done"];

async function request(path = "", method = "GET", body?: object) {
  const res = await fetch(API + path, { 
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`${method} ${API + path} failed (${res.status})`);
  return res;
}

export default function HomePage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    request()
      .then((res) => res.json())
      .then((rows: Task[]) => setTasks(rows.sort((a, b) => b.todo_id - a.todo_id)))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoaded(true));
  }, []);

  // Runs a server call and shows any failure on the page
  async function run(action: () => Promise<void>) {
    setError("");
    try {
      await action();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  async function addTask(e: FormEvent) {
    e.preventDefault();
    const description = text.trim();
    if (!description || saving) return;
    setSaving(true);
    await run(async () => {
      const res = await request("", "POST", { description });
      const [todo]: Task[] = await res.json();
      setTasks((prev) => [todo, ...prev]);
      setText("");
      if (filter === "done") setFilter("all");
    });
    setSaving(false);
  }

  function updateTask(task: Task, changes: Partial<Task>) {
    const next = { ...task, ...changes };
    run(async () => {
      await request(`/${task.todo_id}`, "PUT", {
        description: next.description,
        completed: next.completed,
      });
      setTasks((prev) => prev.map((t) => (t.todo_id === task.todo_id ? next : t)));
    });
  }

  function removeTask(id: number) {
    run(async () => {
      await request(`/${id}`, "DELETE");
      setTasks((prev) => prev.filter((t) => t.todo_id !== id));
    });
  }

  function saveEdit(task: Task, value: string) {
    const description = value.trim();
    if (description && description !== task.description) updateTask(task, { description });
    setEditingId(null);
  }

  const remaining = tasks.filter((t) => !t.completed).length;
  const visible = tasks.filter((t) =>
    filter === "all" ? true : filter === "done" ? t.completed : !t.completed,
  );

  return (
    <main className="flex min-h-dvh items-start justify-center bg-muted/40 p-3 sm:items-center sm:p-6">
      <Card className="w-full max-w-md shadow-md">
        <CardHeader className="space-y-3 p-4">
          <CardTitle className="text-lg">To-do list</CardTitle>

          <form onSubmit={addTask} className="flex gap-2">
            <Input
              value={text}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setText(e.target.value)}
              placeholder="What’s on your mind?"
              aria-label="New task"
            />
            <Button type="submit" size="icon" className="shrink-0" disabled={!text.trim() || saving} aria-label="Add task">
              <Plus className="h-4 w-4" />
            </Button>
          </form>

          <div className="flex gap-1">
            {FILTERS.map((f) => (
              <Button
                key={f}
                size="sm"
                variant={filter === f ? "secondary" : "ghost"}
                className="h-7 capitalize"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {f}
              </Button>
            ))}
          </div>
        </CardHeader>

        <CardContent className="px-4 pb-2">
          {error && (
            <p role="alert" className="pb-2 text-sm text-destructive">{error}</p>
          )}
          {visible.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">
              {!loaded ? "Loading…" : tasks.length === 0 ? "Add your first task above." : `No ${filter} tasks.`}
            </p>
          ) : (
            <ul className="max-h-[50dvh] divide-y overflow-y-auto">
              {visible.map((task) => (
                <li key={task.todo_id} className="flex items-center gap-3 py-1">
                  <Checkbox
                    id={`todo-${task.todo_id}`}
                    checked={task.completed}
                    onCheckedChange={(checked) => updateTask(task, { completed: checked === true })}
                  />

                  {editingId === task.todo_id ? (
                    <Input
                      autoFocus
                      defaultValue={task.description}
                      aria-label="Edit task"
                      className="h-8 min-w-0 flex-1"
                      onBlur={(e: FocusEvent<HTMLInputElement>) => saveEdit(task, e.target.value)}
                      onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => {
                        if (e.key === "Escape") e.currentTarget.value = task.description;
                        if (e.key === "Enter" || e.key === "Escape") e.currentTarget.blur();
                      }}
                    />
                  ) : (
                    <label
                      htmlFor={`todo-${task.todo_id}`}
                      className={`min-w-0 flex-1 cursor-pointer wrap-break-word text-sm ${
                        task.completed ? "text-muted-foreground line-through" : ""
                      }`}
                    >
                      {task.description}
                    </label>
                  )}

                  <div className="flex shrink-0">
                    <Button variant="ghost" size="icon" className="h-8 w-8" aria-label={`Edit ${task.description}`} onClick={() => setEditingId(task.todo_id)}>
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" aria-label={`Delete ${task.description}`} onClick={() => removeTask(task.todo_id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>

        <CardFooter className="justify-between border-t px-4 py-2 text-xs text-muted-foreground">
          <span>
            {remaining} {remaining === 1 ? "task" : "tasks"} left
          </span>
          <Button
            variant="ghost"
            size="sm"
            className="h-7 text-xs"
            disabled={remaining === tasks.length}
            onClick={() => tasks.filter((t) => t.completed).forEach((t) => removeTask(t.todo_id))}
          >
            Clear completed
          </Button>
        </CardFooter>
      </Card>
    </main>
  );
}
