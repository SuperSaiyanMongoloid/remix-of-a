import { useState, useCallback } from "react";
import {
  GlobalSearchProvider,
  SearchThemeProvider,
  ShortcutProvider,
  GlobalSearchShell,
  type GlobalSearchConfig,
  type GlobalSearchTheme,
} from "@/components/global-search";
import {
  sampleTasks,
  sampleNotes,
  taskSection,
  noteSection,
  asyncTaskSection,
  actionSection,
  type Task,
  type Note,
} from "@/data/tasks-data";
import { Search, Plus, CheckCircle2, Clock, Circle, FileText, X } from "lucide-react";

// ── Status helpers ──────────────────────────────────────────────────────────

const statusConfig = {
  todo: { icon: Circle, color: "text-muted-foreground", bg: "bg-muted/50", label: "To Do" },
  "in-progress": { icon: Clock, color: "text-amber-400", bg: "bg-amber-400/10", label: "In Progress" },
  done: { icon: CheckCircle2, color: "text-emerald-400", bg: "bg-emerald-400/10", label: "Done" },
} as const;

const priorityDot = { high: "bg-red-400", medium: "bg-amber-400", low: "bg-emerald-400" } as const;

// ── Main page ───────────────────────────────────────────────────────────────

const TasksDemo = () => {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [activeTab, setActiveTab] = useState<"tasks" | "notes">("tasks");
  const [statusFilter, setStatusFilter] = useState<Task["status"] | "all">("all");

  const theme: GlobalSearchTheme = {
    translucent: true,
    showDetailPanel: true,
    radius: "0.75rem",
    maxWidth: "860px",
    maxHeight: "460px",
    overlayOpacity: 0.6,
    overlayBlur: "8px",
  };

  // Wire up sections — tasks, notes, an async API example, and quick actions
  const config: GlobalSearchConfig = {
    sections: [taskSection, noteSection, asyncTaskSection, actionSection],
    placeholder: "Search tasks, notes, or actions…",
    closeOnSelect: true,
    theme,
  };

  const handleClose = useCallback(() => {
    setClosing(true);
    setTimeout(() => { setOpen(false); setClosing(false); }, 200);
  }, []);

  const filteredTasks = statusFilter === "all"
    ? sampleTasks
    : sampleTasks.filter((t) => t.status === statusFilter);

  return (
    <div className="min-h-screen bg-background">
      {/* ── Top bar ──────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto max-w-5xl flex items-center justify-between px-6 h-14">
          <span className="text-sm font-semibold tracking-tight text-foreground">TaskFlow</span>

          <button
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs text-muted-foreground bg-muted/40 ring-1 ring-border hover:bg-muted/70 transition-colors active:scale-[0.97]"
          >
            <Search className="size-3.5" />
            <span>Search…</span>
            <kbd className="ml-2 rounded bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground/60">⌘K</kbd>
          </button>

          <button className="inline-flex items-center gap-1.5 rounded-lg bg-foreground text-background px-3 py-1.5 text-xs font-medium hover:bg-foreground/90 transition-colors active:scale-[0.97]">
            <Plus className="size-3.5" />
            New
          </button>
        </div>
      </header>

      {/* ── Content ──────────────────────────────────────────────────────── */}
      <main className="mx-auto max-w-5xl px-6 py-8">
        {/* Tab switcher */}
        <div className="flex gap-1 mb-6 p-1 rounded-lg bg-muted/30 w-fit">
          {(["tasks", "notes"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-md text-xs font-medium transition-all active:scale-[0.97] ${
                activeTab === tab
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab === "tasks" ? "Tasks" : "Notes"}
            </button>
          ))}
        </div>

        {activeTab === "tasks" ? (
          <>
            {/* Status filters */}
            <div className="flex gap-2 mb-5 flex-wrap">
              {(["all", "todo", "in-progress", "done"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`px-3 py-1 rounded-md text-xs transition-colors active:scale-[0.97] ${
                    statusFilter === s
                      ? "bg-foreground text-background font-medium"
                      : "bg-muted/40 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {s === "all" ? "All" : statusConfig[s].label}
                </button>
              ))}
            </div>

            {/* Task list */}
            <div className="space-y-2">
              {filteredTasks.map((task) => {
                const cfg = statusConfig[task.status];
                const Icon = cfg.icon;
                return (
                  <div
                    key={task.id}
                    className="group flex items-start gap-3 rounded-lg border border-border bg-card/50 p-4 hover:bg-card transition-colors"
                  >
                    <Icon className={`size-4 mt-0.5 shrink-0 ${cfg.color}`} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-foreground truncate">{task.title}</span>
                        <span className={`size-1.5 rounded-full shrink-0 ${priorityDot[task.priority]}`} />
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{task.description}</p>
                      <div className="flex gap-1.5 mt-2">
                        {task.tags.map((tag) => (
                          <span key={tag} className="px-1.5 py-0.5 rounded bg-muted/60 text-[10px] text-muted-foreground">{tag}</span>
                        ))}
                      </div>
                    </div>
                    <span className="text-[10px] text-muted-foreground/50 tabular-nums shrink-0">{task.createdAt}</span>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          /* Note list */
          <div className="grid gap-3 sm:grid-cols-2">
            {sampleNotes.map((note) => (
              <div
                key={note.id}
                className="rounded-lg border border-border bg-card/50 p-4 hover:bg-card transition-colors"
              >
                <div className="flex items-center gap-2 mb-2">
                  <FileText className="size-3.5 text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground truncate">{note.title}</span>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-3 whitespace-pre-line">{note.body}</p>
                <div className="flex items-center justify-between mt-3">
                  <span className="px-1.5 py-0.5 rounded bg-muted/60 text-[10px] text-muted-foreground">{note.folder}</span>
                  <span className="text-[10px] text-muted-foreground/50 tabular-nums">{note.updatedAt}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* ── Hint bar ─────────────────────────────────────────────────────── */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-20">
        <button
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-full bg-card/80 backdrop-blur border border-border px-4 py-2 text-xs text-muted-foreground shadow-lg hover:text-foreground transition-colors active:scale-[0.97]"
        >
          <Search className="size-3.5" />
          Press <kbd className="font-mono bg-muted/60 px-1.5 py-0.5 rounded text-[10px]">⌘K</kbd> to search everything
        </button>
      </div>

      {/* ── Search modal ─────────────────────────────────────────────────── */}
      <GlobalSearchProvider config={config} defaultOpen={false}>
        <SearchThemeProvider theme={theme}>
          <ShortcutProvider>
            {open && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <div
                  className="absolute inset-0 bg-background/60 backdrop-blur-sm animate-fade-in"
                  onClick={handleClose}
                />
                <div className="relative z-10">
                  <GlobalSearchShell closing={closing} />
                </div>
              </div>
            )}
          </ShortcutProvider>
        </SearchThemeProvider>
      </GlobalSearchProvider>
    </div>
  );
};

export default TasksDemo;
