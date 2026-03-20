import type { GlobalSearchItem, GlobalSearchSection } from "@/components/global-search";

// ── Task / Note types ───────────────────────────────────────────────────────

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
  { id: "t-2", title: "Implement auth flow", description: "Add sign-up, login, password reset with email verification using Lovable Cloud.", status: "todo", priority: "high", tags: ["backend", "auth"], createdAt: "2026-03-17" },
  { id: "t-3", title: "Write API documentation", description: "Document all REST endpoints with request/response examples in OpenAPI format.", status: "todo", priority: "medium", tags: ["docs", "api"], createdAt: "2026-03-16" },
  { id: "t-4", title: "Fix mobile nav overflow", description: "Hamburger menu items overflow on screens narrower than 360px.", status: "in-progress", priority: "medium", tags: ["bug", "mobile"], createdAt: "2026-03-15" },
  { id: "t-5", title: "Add dark mode toggle", description: "Implement theme switching with system preference detection and localStorage persistence.", status: "done", priority: "low", tags: ["feature", "ui"], createdAt: "2026-03-14" },
  { id: "t-6", title: "Set up CI pipeline", description: "Configure GitHub Actions for lint, test, build on every PR.", status: "done", priority: "high", tags: ["devops"], createdAt: "2026-03-13" },
  { id: "t-7", title: "Optimize image loading", description: "Add lazy loading, WebP conversion, and responsive srcset for all product images.", status: "todo", priority: "medium", tags: ["performance"], createdAt: "2026-03-12" },
  { id: "t-8", title: "User feedback survey", description: "Create and distribute a short survey to gather UX pain points from beta users.", status: "todo", priority: "low", tags: ["research", "ux"], createdAt: "2026-03-11" },
];

export const sampleNotes: Note[] = [
  { id: "n-1", title: "Meeting notes — Sprint 14", body: "Discussed velocity improvements. Team agreed to reduce WIP limit to 3. Backend migration pushed to next sprint.", folder: "Work", updatedAt: "2026-03-19" },
  { id: "n-2", title: "Architecture decision: Edge functions", body: "Moving compute-heavy validation to edge functions for lower latency. Using Deno runtime with Supabase.", folder: "Work", updatedAt: "2026-03-18" },
  { id: "n-3", title: "Reading list", body: "• Designing Data-Intensive Applications\n• Staff Engineer by Will Larson\n• Building Microservices (2nd ed)", folder: "Personal", updatedAt: "2026-03-17" },
  { id: "n-4", title: "Recipe: Sourdough starter", body: "Day 1: 50g flour + 50g water. Day 2-7: discard half, feed 50g+50g. Keep at 24°C.", folder: "Personal", updatedAt: "2026-03-15" },
  { id: "n-5", title: "API rate limiting strategy", body: "Token bucket with 100 req/min per user. Redis-backed counter. Return 429 with Retry-After header.", folder: "Work", updatedAt: "2026-03-14" },
];

// ── Normalize helpers ─────────────────────────────────────────────────────

const priorityEmoji: Record<Task["priority"], string> = {
  high: "🔴",
  medium: "🟡",
  low: "🟢",
};

const statusLabel: Record<Task["status"], string> = {
  todo: "To Do",
  "in-progress": "In Progress",
  done: "Done",
};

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

// ── Search sections ─────────────────────────────────────────────────────────

/**
 * Static sections — pass your data array + a normalize function.
 * The search component handles filtering, ranking, and rendering.
 */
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
 * Async section — simulates fetching tasks from an API.
 * In a real app, replace the setTimeout with a fetch() call.
 */
export const asyncTaskSection: GlobalSearchSection = {
  id: "api-tasks",
  title: "From API",
  priority: 2,
  resolver: async () => {
    // Simulate network latency
    await new Promise((r) => setTimeout(r, 800));
    return [
      { id: "api-1", label: "Migrate database schema", type: "To Do", source: "🔴 high", description: "Run migration scripts for v2 schema changes." },
      { id: "api-2", label: "Update dependencies", type: "Done", source: "🟡 medium", description: "Bump all packages to latest stable versions." },
      { id: "api-3", label: "Review PR #247", type: "In Progress", source: "🔴 high", description: "Code review for the new search component integration." },
    ];
  },
};

// Quick actions — things the user can do, not things to find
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
