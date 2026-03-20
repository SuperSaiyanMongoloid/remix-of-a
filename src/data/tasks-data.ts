import type { GlobalSearchItem, GlobalSearchSection } from "@/components/global-search";

// ── Domain types ────────────────────────────────────────────────────────────

export type Task = {
  id: string;
  title: string;
  description: string;
  status: "todo" | "in-progress" | "done";
  priority: "low" | "medium" | "high";
  tags: string[];
  createdAt: string;
};

export type Note = {
  id: string;
  title: string;
  body: string;
  folder: string;
  updatedAt: string;
};

// ── Sample data ─────────────────────────────────────────────────────────────

export const sampleTasks: Task[] = [
  { id: "t-1", title: "Design landing page wireframes", description: "Create low-fi wireframes for the new marketing site hero, features, and pricing sections.", status: "in-progress", priority: "high", tags: ["design", "marketing"], createdAt: "2026-03-18" },
  { id: "t-2", title: "Implement auth flow", description: "Add sign-up, login, password reset with email verification.", status: "todo", priority: "high", tags: ["backend", "auth"], createdAt: "2026-03-17" },
  { id: "t-3", title: "Write API documentation", description: "Document all REST endpoints with request/response examples in OpenAPI format.", status: "todo", priority: "medium", tags: ["docs", "api"], createdAt: "2026-03-16" },
  { id: "t-4", title: "Fix mobile nav overflow", description: "Hamburger menu items overflow on screens narrower than 360px.", status: "in-progress", priority: "medium", tags: ["bug", "mobile"], createdAt: "2026-03-15" },
  { id: "t-5", title: "Add dark mode toggle", description: "Implement theme switching with system preference detection and localStorage persistence.", status: "done", priority: "low", tags: ["feature", "ui"], createdAt: "2026-03-14" },
  { id: "t-6", title: "Set up CI pipeline", description: "Configure GitHub Actions for lint, test, build on every PR.", status: "done", priority: "high", tags: ["devops"], createdAt: "2026-03-13" },
  { id: "t-7", title: "Optimize image loading", description: "Add lazy loading, WebP conversion, and responsive srcset for all product images.", status: "todo", priority: "medium", tags: ["performance"], createdAt: "2026-03-12" },
  { id: "t-8", title: "User feedback survey", description: "Create and distribute a short survey to gather UX pain points from beta users.", status: "todo", priority: "low", tags: ["research", "ux"], createdAt: "2026-03-11" },
];

export const sampleNotes: Note[] = [
  { id: "n-1", title: "Meeting notes — Sprint 14", body: "Discussed velocity improvements. Team agreed to reduce WIP limit to 3. Backend migration pushed to next sprint.", folder: "Work", updatedAt: "2026-03-19" },
  { id: "n-2", title: "Architecture decision: Edge functions", body: "Moving compute-heavy validation to edge functions for lower latency. Using Deno runtime.", folder: "Work", updatedAt: "2026-03-18" },
  { id: "n-3", title: "Reading list", body: "• Designing Data-Intensive Applications\n• Staff Engineer by Will Larson\n• Building Microservices (2nd ed)", folder: "Personal", updatedAt: "2026-03-17" },
  { id: "n-4", title: "Recipe: Sourdough starter", body: "Day 1: 50g flour + 50g water. Day 2-7: discard half, feed 50g+50g. Keep at 24°C.", folder: "Personal", updatedAt: "2026-03-15" },
  { id: "n-5", title: "API rate limiting strategy", body: "Token bucket with 100 req/min per user. Redis-backed counter. Return 429 with Retry-After header.", folder: "Work", updatedAt: "2026-03-14" },
];

// ── Normalize helpers ─────────────────────────────────────────────────────

const priorityEmoji: Record<Task["priority"], string> = { high: "🔴", medium: "🟡", low: "🟢" };
const statusLabel: Record<Task["status"], string> = { todo: "To Do", "in-progress": "In Progress", done: "Done" };

/**
 * Convert a Task into a GlobalSearchItem.
 * This is the key integration point — the `normalize` function
 * maps your domain model to the search item shape.
 */
export function normalizeTask(task: Task): GlobalSearchItem {
  return {
    id: task.id,
    label: task.title,
    description: task.description,
    type: statusLabel[task.status],
    source: `${priorityEmoji[task.priority]} ${task.priority}`,
    keywords: [...task.tags, task.status, task.priority],
    meta: { status: task.status, priority: task.priority, tags: task.tags, createdAt: task.createdAt },
    action: () => console.log(`Selected task: ${task.title}`),
  };
}

export function normalizeNote(note: Note): GlobalSearchItem {
  return {
    id: note.id,
    label: note.title,
    description: note.body,
    type: "Note",
    source: note.folder,
    keywords: [note.folder.toLowerCase()],
    meta: { folder: note.folder, updatedAt: note.updatedAt },
    action: () => console.log(`Selected note: ${note.title}`),
  };
}

// ── Sections ────────────────────────────────────────────────────────────────

/** Static section with a normalize function */
export const taskSection: GlobalSearchSection<Task> = {
  id: "tasks",
  title: "Tasks",
  priority: 0,
  resolver: sampleTasks,
  normalize: normalizeTask,
};

export const noteSection: GlobalSearchSection<Note> = {
  id: "notes",
  title: "Notes",
  priority: 1,
  resolver: sampleNotes,
  normalize: normalizeNote,
};

/**
 * Real async API section — fetches todos from JSONPlaceholder.
 * Demonstrates how to integrate any REST API.
 */
export const apiTodosSection: GlobalSearchSection = {
  id: "api-todos",
  title: "API Todos (JSONPlaceholder)",
  priority: 2,
  resolver: async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=8");
    if (!res.ok) throw new Error(`API error: ${res.status}`);
    const todos: { id: number; title: string; completed: boolean }[] = await res.json();
    return todos.map((t) => ({
      id: `jp-${t.id}`,
      label: t.title,
      type: t.completed ? "Done" : "To Do",
      source: "JSONPlaceholder",
      description: `Todo #${t.id} — ${t.completed ? "completed" : "pending"}`,
      keywords: [t.completed ? "done" : "todo"],
    }));
  },
};

/**
 * Real async API section — fetches users from JSONPlaceholder.
 * Shows a different data shape normalized into search items.
 */
export const apiUsersSection: GlobalSearchSection = {
  id: "api-users",
  title: "API Users (JSONPlaceholder)",
  priority: 3,
  resolver: async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!res.ok) throw new Error(`API error: ${res.status}`);
    const users: { id: number; name: string; email: string; company: { name: string } }[] = await res.json();
    return users.map((u) => ({
      id: `user-${u.id}`,
      label: u.name,
      type: "User",
      source: u.company.name,
      description: u.email,
      keywords: [u.email, u.company.name.toLowerCase()],
    }));
  },
};

/** Quick actions — things the user can do, not things to find */
export const actionSection: GlobalSearchSection = {
  id: "actions",
  title: "Actions",
  priority: 10,
  resolver: [
    { id: "act-1", label: "Create new task", type: "Action", source: "Tasks", description: "Add a new task to your board.", action: () => console.log("Create task") },
    { id: "act-2", label: "Create new note", type: "Action", source: "Notes", description: "Start a new note.", action: () => console.log("Create note") },
    { id: "act-3", label: "Export all data", type: "Action", source: "System", description: "Download your tasks and notes as JSON.", action: () => console.log("Export") },
  ],
};
