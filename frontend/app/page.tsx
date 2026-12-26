import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Pencil, Plus, Trash2 } from "lucide-react";

const tasks = [
  { id: "1", text: "Design the to-do page", done: true },
  { id: "2", text: "Complete the frontend", done: false },
  { id: "3", text: "Connect the backend", done: false },
];

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-start justify-center bg-muted/40 p-3 sm:items-center sm:p-6">
      <Card className="w-full max-w-md shadow-md">
        <CardHeader className="space-y-3 p-4">
          <CardTitle className="text-lg">To-do list</CardTitle>
          <div className="flex gap-2">
            <input
              aria-label="New task"
              placeholder="What’s on your mind?"
              className="h-10 min-w-0 flex-1 rounded-md border bg-background px-3 text-sm"
            />
            <Button size="icon" className="shrink-0" aria-label="Add task">
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="px-4 pb-2">
          <ul className="divide-y">
            {tasks.map((task) => (
              <li key={task.id} className="flex items-center gap-3 py-1">
                <Checkbox id={task.id} defaultChecked={task.done} />
                <label htmlFor={task.id} className="min-w-0 flex-1 wrap-break-word text-sm">
                  {task.text}
                </label>
                <Button variant="ghost" size="icon" aria-label="Edit task">
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="text-destructive" aria-label="Delete task">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </li>
            ))}
          </ul>
        </CardContent>

        <CardFooter className="border-t px-4 py-3 text-xs text-muted-foreground">
          2 tasks left
        </CardFooter>
      </Card>
    </main>
  );
}
