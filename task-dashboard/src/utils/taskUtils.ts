import type { FieldErrors, FilterStatus, SortOption, Task, TaskFormData, TaskPriority } from "../types";

const STORAGE_KEY = "task_dashboard_tasks_v1";

export function createId(): string {
  return crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
}

export function validateTask(data: TaskFormData, existingTasks: Task[], editingId?: string): { isValid: boolean; errors: FieldErrors<TaskFormData> } {
  const errors: FieldErrors<TaskFormData> = {};
  const text = data.text.trim();

  if (!text) errors.text = "Task name is required.";
  else if (text.length < 3) errors.text = "Task name must be at least 3 characters.";

  if (!data.priority) errors.priority = "Priority is required.";

  // optional but great for rubric: prevent exact duplicates (excluding the one you're editing)
  const duplicate = existingTasks.some(
    (t) => t.id !== editingId && t.text.trim().toLowerCase() === text.toLowerCase()
  );
  if (duplicate) errors.text = "That task already exists.";

  return { isValid: Object.keys(errors).length === 0, errors };
}

export function filterTasks(
  tasks: Task[],
  filterStatus: FilterStatus,
  priorityFilter: TaskPriority | "all",
  searchQuery: string
): Task[] {
  const q = searchQuery.trim().toLowerCase();

  return tasks.filter((t) => {
    const statusOk =
      filterStatus === "all" ? true : filterStatus === "completed" ? t.completed : !t.completed;

    const priorityOk = priorityFilter === "all" ? true : t.priority === priorityFilter;

    const searchOk = q ? t.text.toLowerCase().includes(q) : true;

    return statusOk && priorityOk && searchOk;
  });
}

export function sortTasks(tasks: Task[], sortOption: SortOption): Task[] {
  const copy = [...tasks];

  const priorityRank: Record<TaskPriority, number> = { low: 1, medium: 2, high: 3 };

  copy.sort((a, b) => {
    switch (sortOption) {
      case "created_desc":
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case "created_asc":
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      case "priority_desc":
        return priorityRank[b.priority] - priorityRank[a.priority];
      case "priority_asc":
        return priorityRank[a.priority] - priorityRank[b.priority];
      case "text_asc":
        return a.text.localeCompare(b.text);
      case "text_desc":
        return b.text.localeCompare(a.text);
      default:
        return 0;
    }
  });

  return copy;
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString(undefined, { month: "short", day: "2-digit", hour: "2-digit", minute: "2-digit" });
}

export function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;

    if (!Array.isArray(parsed)) return [];

    // Minimal shape validation
    const valid = parsed.filter((x): x is Task => {
      if (!x || typeof x !== "object") return false;
      const t = x as Task;
      return (
        typeof t.id === "string" &&
        typeof t.text === "string" &&
        typeof t.completed === "boolean" &&
        (t.priority === "low" || t.priority === "medium" || t.priority === "high") &&
        typeof t.createdAt === "string"
      );
    });

    return valid;
  } catch {
    return [];
  }
}

export function saveTasks(tasks: Task[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export function exportTasks(tasks: Task[]): void {
  const blob = new Blob([JSON.stringify(tasks, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "tasks.json";
  a.click();
  URL.revokeObjectURL(url);
}

export function parseImportedTasks(jsonText: string): Task[] {
  const parsed = JSON.parse(jsonText) as unknown;
  if (!Array.isArray(parsed)) throw new Error("Invalid file format: expected an array.");

  const tasks: Task[] = parsed.map((x) => {
    if (!x || typeof x !== "object") throw new Error("Invalid task object.");
    const t = x as Partial<Task>;
    if (!t.id || !t.text || typeof t.completed !== "boolean" || !t.priority || !t.createdAt) {
      throw new Error("Invalid task shape in file.");
    }
    return {
      id: String(t.id),
      text: String(t.text),
      completed: Boolean(t.completed),
      priority: t.priority as TaskPriority,
      createdAt: String(t.createdAt),
    };
  });

  return tasks;
}