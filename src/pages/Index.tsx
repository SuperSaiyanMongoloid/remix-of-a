import { useState, useCallback } from "react";
import {
  GlobalSearchProvider,
  SearchThemeProvider,
  ShortcutProvider,
  GlobalSearchShell,
  GlobalSearchTrigger,
  type GlobalSearchConfig,
  type GlobalSearchTheme,
} from "@/components/global-search";
import { searchSections, asyncExampleSection } from "@/data/search-sections";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Search, Layers, Zap, Code2, Box } from "lucide-react";

const Index = () => {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const navigate = useNavigate();

  const theme: GlobalSearchTheme = {
    translucent: true,
    showDetailPanel: true,
    radius: "0.75rem",
    maxWidth: "860px",
    maxHeight: "460px",
    overlayOpacity: 0.5,
    overlayBlur: "4px",
  };

  const config: GlobalSearchConfig = {
    sections: [...searchSections, asyncExampleSection],
    placeholder: "Try searching commands…",
    closeOnSelect: true,
    theme,
  };

  const handleClose = useCallback(() => {
    setClosing(true);
    setTimeout(() => { setOpen(false); setClosing(false); }, 200);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="relative flex flex-col items-center justify-center px-6 pt-24 pb-16 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,hsl(0_0%_16%)_0%,transparent_60%)]" />

        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-muted/40 px-3 py-1 text-[11px] text-muted-foreground mb-6 ring-1 ring-border">
            <Box className="size-3" />
            Global Search Component
          </div>

          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground leading-[1.1] text-balance">
            A command palette for any React app
          </h1>
          <p className="mt-4 text-sm text-muted-foreground max-w-lg mx-auto leading-relaxed text-pretty">
            Drop-in search with sections, async resolvers, sub-pages, keyboard navigation, and a detail panel. Works with any data shape — just provide a <code className="px-1 py-0.5 rounded bg-muted/60 text-xs font-mono">normalize</code> function.
          </p>

          <div className="flex items-center justify-center gap-3 mt-8">
            <button
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg bg-foreground text-background px-4 py-2.5 text-sm font-medium hover:bg-foreground/90 transition-colors active:scale-[0.97]"
            >
              <Search className="size-4" />
              Try it live
            </button>
            <button
              onClick={() => navigate("/tasks")}
              className="inline-flex items-center gap-2 rounded-lg bg-muted/40 text-foreground px-4 py-2.5 text-sm font-medium ring-1 ring-border hover:bg-muted/60 transition-colors active:scale-[0.97]"
            >
              Tasks demo
              <ArrowRight className="size-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-4xl px-6 pb-20">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            {
              icon: Layers,
              title: "Section-based",
              body: "Group items into sections with independent resolvers — static arrays, sync factories, or async fetchers.",
            },
            {
              icon: Zap,
              title: "Async-ready",
              body: "Sections can fetch from APIs. Loading states, error handling, and partial hydration are built in.",
            },
            {
              icon: Code2,
              title: "Any data shape",
              body: "Pass a normalize function to map your domain models (tasks, notes, users) to search items.",
            },
          ].map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="rounded-lg border border-border bg-card/40 p-5 hover:bg-card/60 transition-colors"
            >
              <Icon className="size-5 text-muted-foreground mb-3" />
              <h3 className="text-sm font-medium text-foreground">{title}</h3>
              <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Code example ─────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-4xl px-6 pb-20">
        <h2 className="text-lg font-semibold text-foreground mb-1">Quick start</h2>
        <p className="text-xs text-muted-foreground mb-5">Wire up the search in under 30 lines.</p>

        <div className="rounded-lg border border-border bg-card/60 overflow-hidden">
          <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-border bg-muted/20">
            <span className="size-2.5 rounded-full bg-destructive/60" />
            <span className="size-2.5 rounded-full bg-amber-400/60" />
            <span className="size-2.5 rounded-full bg-emerald-400/60" />
            <span className="ml-3 text-[11px] text-muted-foreground font-mono">app.tsx</span>
          </div>
          <pre className="p-5 text-xs font-mono text-muted-foreground leading-relaxed overflow-x-auto">
            <code>{`import { GlobalSearchProvider, SearchThemeProvider,
         ShortcutProvider, GlobalSearchShell } from "./global-search";

// 1. Define sections with your data
const config = {
  sections: [
    {
      id: "tasks",
      title: "Tasks",
      resolver: myTasks,          // Task[]
      normalize: (t) => ({        // Task → GlobalSearchItem
        id: t.id,
        label: t.title,
        description: t.body,
        type: t.status,
        keywords: t.tags,
      }),
    },
    {
      id: "api-results",
      title: "Remote",
      resolver: async () => {     // async fetcher
        const res = await fetch("/api/search");
        return res.json();
      },
    },
  ],
  placeholder: "Search tasks…",
};

// 2. Wrap your app
<GlobalSearchProvider config={config}>
  <SearchThemeProvider theme={theme}>
    <ShortcutProvider>
      <GlobalSearchShell />
    </ShortcutProvider>
  </SearchThemeProvider>
</GlobalSearchProvider>`}</code>
          </pre>
        </div>
      </section>

      {/* ── Footer link ──────────────────────────────────────────────────── */}
      <footer className="border-t border-border py-8 text-center">
        <button
          onClick={() => navigate("/tasks")}
          className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          See it in action — Tasks App Demo
          <ArrowRight className="size-3" />
        </button>
      </footer>

      {/* ── Search modal ─────────────────────────────────────────────────── */}
      <GlobalSearchProvider config={config} defaultOpen={false}>
        <SearchThemeProvider theme={theme}>
          <ShortcutProvider>
            {open && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <div
                  className="absolute inset-0 bg-background/50 backdrop-blur-sm animate-fade-in"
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

export default Index;
