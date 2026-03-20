import { useState, useCallback } from "react";
import {
  GlobalSearchProvider,
  SearchThemeProvider,
  ShortcutProvider,
  GlobalSearchShell,
  type GlobalSearchConfig,
  type GlobalSearchTheme,
} from "@/components/global-search";
import { searchSections, asyncExampleSection } from "@/data/search-sections";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Search,
  Layers,
  Zap,
  Code2,
  Box,
  Palette,
  Settings,
  Puzzle,
  BookOpen,
  Command,
  Sparkles,
  Copy,
  Check,
  ChevronRight,
  Terminal,
  Keyboard,
  Database,
  Filter,
  Clock,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// ── Code snippets ───────────────────────────────────────────────────────────

const snippets = {
  quickstart: `import {
  GlobalSearchProvider,
  SearchThemeProvider,
  ShortcutProvider,
  GlobalSearchShell,
} from "@your-org/command-palette";

function App() {
  const config = {
    sections: [
      {
        id: "commands",
        title: "Commands",
        resolver: [
          { id: "1", label: "New File", type: "Action" },
          { id: "2", label: "Open Settings", type: "Action" },
        ],
      },
    ],
    placeholder: "Type a command or search...",
  };

  return (
    <GlobalSearchProvider config={config}>
      <SearchThemeProvider>
        <ShortcutProvider>
          <GlobalSearchShell />
          {/* Your app content */}
        </ShortcutProvider>
      </SearchThemeProvider>
    </GlobalSearchProvider>
  );
}`,

  asyncResolver: `// Fetch data from any API
const section: GlobalSearchSection = {
  id: "users",
  title: "Team Members",
  priority: 1,
  resolver: async () => {
    const res = await fetch("/api/users");
    const users = await res.json();
    
    return users.map((user) => ({
      id: user.id,
      label: user.name,
      description: user.email,
      type: user.role,
      icon: <Avatar src={user.avatar} />,
      action: () => navigate(\`/users/\${user.id}\`),
    }));
  },
};`,

  normalize: `// Transform any data shape to search items
type Task = {
  id: number;
  title: string;
  status: "todo" | "done";
  assignee: string;
};

const taskSection: GlobalSearchSection<Task> = {
  id: "tasks",
  title: "Tasks",
  resolver: fetchTasks,
  normalize: (task) => ({
    id: \`task-\${task.id}\`,
    label: task.title,
    type: task.status === "done" ? "Completed" : "In Progress",
    description: \`Assigned to \${task.assignee}\`,
    keywords: [task.status, task.assignee],
    action: () => openTask(task.id),
  }),
};`,

  theme: `const theme: GlobalSearchTheme = {
  // Dimensions
  maxWidth: "860px",
  maxHeight: "460px",
  radius: "0.75rem",

  // Behavior
  translucent: true,           // Frosted glass effect
  showDetailPanel: true,       // Right-side preview

  // Overlay
  overlayOpacity: 0.6,
  overlayBlur: "8px",

  // Colors (HSL values)
  colors: {
    background: "0 0% 10%",
    accent: "0 0% 18%",
    border: "0 0% 18%",
  },
};`,

  subPages: `// Nested navigation with drill-down
const section: GlobalSearchSection = {
  id: "apps",
  title: "Applications",
  resolver: [
    {
      id: "github",
      label: "GitHub",
      type: "Extension",
      icon: <GithubIcon />,
      children: [
        { id: "gh-1", label: "Create Issue" },
        { id: "gh-2", label: "New Pull Request" },
        { id: "gh-3", label: "Browse Repos" },
      ],
    },
    {
      id: "slack",
      label: "Slack",
      type: "Extension",
      children: [
        { id: "sl-1", label: "Send Message" },
        { id: "sl-2", label: "Set Status" },
      ],
    },
  ],
};`,

  customFilter: `// Custom filtering logic per section
const section: GlobalSearchSection = {
  id: "files",
  title: "Files",
  resolver: files,
  
  // Override default fuzzy matching
  filter: (item, query) => {
    if (!query) return true;
    
    // Exact path matching
    const path = item.meta?.path as string;
    return path?.toLowerCase().includes(query.toLowerCase())
      || item.label.toLowerCase().includes(query.toLowerCase());
  },
};`,
};

// ── Feature cards data ────────────────────────────────────────────────────

const features = [
  {
    icon: Layers,
    title: "Section-based Architecture",
    body: "Organize commands into logical sections with independent data sources, priorities, and rendering.",
  },
  {
    icon: Zap,
    title: "Async Data Loading",
    body: "Built-in support for async resolvers with loading states, error handling, and caching.",
  },
  {
    icon: Code2,
    title: "Type-safe Normalization",
    body: "Transform any data shape into search items with full TypeScript inference.",
  },
  {
    icon: Palette,
    title: "Complete Theming",
    body: "Control every visual aspect - dimensions, colors, translucency, shadows, and more.",
  },
  {
    icon: Puzzle,
    title: "Nested Sub-pages",
    body: "Items with children create drillable sub-pages with breadcrumb navigation.",
  },
  {
    icon: Filter,
    title: "Custom Filtering",
    body: "Override the default fuzzy matcher with your own filter logic per section.",
  },
  {
    icon: Clock,
    title: "Recent Searches",
    body: "Automatically remembers recent selections with configurable persistence.",
  },
  {
    icon: Keyboard,
    title: "Keyboard-first",
    body: "Full keyboard navigation with arrow keys, Enter, Escape, and customizable shortcuts.",
  },
];

// ── Props reference data ────────────────────────────────────────────────────

const configProps = [
  { name: "sections", type: "GlobalSearchSection[]", required: true, desc: "Array of section definitions with resolvers and optional normalize/filter functions." },
  { name: "placeholder", type: "string", required: false, desc: "Placeholder text for the search input." },
  { name: "theme", type: "GlobalSearchTheme", required: false, desc: "Visual theme overrides for dimensions, colors, and behavior." },
  { name: "closeOnSelect", type: "boolean", required: false, desc: "Close the palette when an item is selected. Default: true." },
  { name: "debounceMs", type: "number", required: false, desc: "Debounce delay for search input. Default: 150ms." },
  { name: "maxRecentSearches", type: "number", required: false, desc: "Max recent items to remember. Default: 5." },
  { name: "showRecentSearches", type: "boolean", required: false, desc: "Show recent searches section. Default: true." },
];

const sectionProps = [
  { name: "id", type: "string", required: true, desc: "Unique identifier for this section." },
  { name: "title", type: "string", required: false, desc: "Display heading for the section." },
  { name: "priority", type: "number", required: false, desc: "Sort order - lower numbers appear first." },
  { name: "resolver", type: "T[] | () => T[] | () => Promise<T[]>", required: true, desc: "Data source - static array, sync function, or async fetcher." },
  { name: "normalize", type: "(item: T) => GlobalSearchItem", required: false, desc: "Transform your domain type into a GlobalSearchItem." },
  { name: "filter", type: "(item, query) => boolean", required: false, desc: "Custom filter function. Overrides the default fuzzy matcher." },
];

const itemProps = [
  { name: "id", type: "string", required: true, desc: "Unique identifier." },
  { name: "label", type: "string", required: true, desc: "Primary display text." },
  { name: "description", type: "string", required: false, desc: "Shown in the detail panel." },
  { name: "icon", type: "ReactNode | string", required: false, desc: "JSX element or image URL." },
  { name: "type", type: "string", required: false, desc: "Category label (e.g. 'Command', 'Action')." },
  { name: "source", type: "string", required: false, desc: "Origin label (e.g. 'GitHub', 'API')." },
  { name: "shortcut", type: "string[]", required: false, desc: "Keyboard shortcut hint, e.g. ['Cmd', 'K']." },
  { name: "action", type: "() => void", required: false, desc: "Callback when item is selected." },
  { name: "href", type: "string", required: false, desc: "URL to navigate to on selection." },
  { name: "children", type: "GlobalSearchItem[]", required: false, desc: "Sub-items - creates a drillable sub-page." },
];

// ── Component ───────────────────────────────────────────────────────────────

const Index = () => {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [activeSnippet, setActiveSnippet] = useState<keyof typeof snippets>("quickstart");
  const [copiedSnippet, setCopiedSnippet] = useState<string | null>(null);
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
    placeholder: "Search commands, actions, and more...",
    closeOnSelect: true,
    theme,
  };

  const handleClose = useCallback(() => {
    setClosing(true);
    setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 200);
  }, []);

  const handleCopySnippet = useCallback((key: string) => {
    navigator.clipboard.writeText(snippets[key as keyof typeof snippets]);
    setCopiedSnippet(key);
    setTimeout(() => setCopiedSnippet(null), 2000);
  }, []);

  const snippetTabs: { key: keyof typeof snippets; label: string; icon: React.ReactNode }[] = [
    { key: "quickstart", label: "Quick Start", icon: <Sparkles className="size-3" /> },
    { key: "asyncResolver", label: "Async Data", icon: <Database className="size-3" /> },
    { key: "normalize", label: "Normalize", icon: <Code2 className="size-3" /> },
    { key: "theme", label: "Theming", icon: <Palette className="size-3" /> },
    { key: "subPages", label: "Sub-pages", icon: <Layers className="size-3" /> },
    { key: "customFilter", label: "Filtering", icon: <Filter className="size-3" /> },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* ── Navigation ───────────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto max-w-5xl flex items-center justify-between px-6 h-14">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center size-7 rounded-lg bg-foreground">
              <Command className="size-4 text-background" />
            </div>
            <span className="text-sm font-semibold tracking-tight text-foreground">Command Palette</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#features" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#examples" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Examples
            </a>
            <a href="#api" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              API
            </a>
            <button
              onClick={() => navigate("/tasks")}
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Live Demo
              <ArrowRight className="size-3" />
            </button>
          </div>
        </div>
      </nav>

      {/* ── Hero Section ─────────────────────────────────────────────────── */}
      <section className="relative flex flex-col items-center justify-center px-6 pt-24 pb-20 text-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,hsl(0_0%_16%)_0%,transparent_60%)]" />
        
        {/* Floating elements */}
        <motion.div
          className="absolute top-20 left-[15%] size-32 rounded-full bg-gradient-to-br from-muted/20 to-transparent blur-3xl"
          animate={{ y: [0, -10, 0], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-32 right-[20%] size-24 rounded-full bg-gradient-to-br from-muted/20 to-transparent blur-3xl"
          animate={{ y: [0, 10, 0], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />

        <div className="relative z-10 max-w-2xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full bg-muted/40 px-4 py-1.5 text-[11px] text-muted-foreground mb-8 ring-1 ring-border"
          >
            <Box className="size-3" />
            Reusable React Component
            <span className="h-1 w-1 rounded-full bg-muted-foreground/50" />
            <span className="text-foreground font-medium">v2.0</span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-semibold tracking-tight text-foreground leading-[1.1] text-balance"
          >
            A command palette for
            <br />
            <span className="text-muted-foreground">any React application</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-base text-muted-foreground max-w-lg mx-auto leading-relaxed text-pretty"
          >
            Sections, async resolvers, nested sub-pages, keyboard navigation, detail panel, and complete theme control. Works with any data shape.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex items-center justify-center gap-3 mt-10"
          >
            <button
              onClick={() => setOpen(true)}
              className="group inline-flex items-center gap-2.5 rounded-lg bg-foreground text-background px-5 py-3 text-sm font-medium hover:bg-foreground/90 transition-all active:scale-[0.98]"
            >
              <Search className="size-4" />
              Try it now
              <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-background/20 text-[10px] font-mono">
                <Command className="size-2.5" />K
              </kbd>
            </button>
            <button
              onClick={() => navigate("/tasks")}
              className="inline-flex items-center gap-2 rounded-lg bg-muted/40 text-foreground px-5 py-3 text-sm font-medium ring-1 ring-border hover:bg-muted/60 transition-all active:scale-[0.98]"
            >
              View Demo
              <ArrowRight className="size-3.5" />
            </button>
          </motion.div>

          {/* Keyboard hint */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-6 text-xs text-muted-foreground/60"
          >
            Press <kbd className="px-1.5 py-0.5 rounded bg-muted/60 text-[10px] font-mono text-muted-foreground">Cmd + K</kbd> anywhere to open
          </motion.p>
        </div>
      </section>

      {/* ── Features Grid ────────────────────────────────────────────────── */}
      <section id="features" className="mx-auto max-w-5xl px-6 pb-20">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-2">Everything you need</h2>
          <p className="text-sm text-muted-foreground">Built with flexibility and developer experience in mind</p>
        </div>
        
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, body }, idx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="group rounded-xl border border-border bg-card/40 p-5 hover:bg-card/60 hover:border-border/80 transition-all"
            >
              <div className="flex items-center justify-center size-9 rounded-lg bg-muted/50 mb-4 group-hover:bg-muted/70 transition-colors">
                <Icon className="size-4 text-muted-foreground group-hover:text-foreground transition-colors" />
              </div>
              <h3 className="text-sm font-medium text-foreground mb-1.5">{title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Interactive Demo ─────────────────────────────────────────────── */}
      <section className="mx-auto max-w-5xl px-6 pb-20">
        <div className="rounded-2xl border border-border bg-card/30 p-8 lg:p-12">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
            <div className="flex-1 text-center lg:text-left">
              <h2 className="text-2xl font-semibold text-foreground mb-3">See it in action</h2>
              <p className="text-sm text-muted-foreground mb-6 max-w-md">
                Open the command palette to explore async data loading, nested sub-pages, keyboard navigation, and more.
              </p>
              <button
                onClick={() => setOpen(true)}
                className="inline-flex items-center gap-2 rounded-lg bg-foreground text-background px-4 py-2.5 text-sm font-medium hover:bg-foreground/90 transition-colors active:scale-[0.98]"
              >
                <Terminal className="size-4" />
                Open Command Palette
              </button>
            </div>
            <div className="flex-1 flex justify-center">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-muted/20 via-transparent to-muted/20 rounded-2xl blur-2xl" />
                <div className="relative rounded-xl border border-border bg-card/60 p-4 backdrop-blur-sm">
                  <div className="flex items-center gap-2 text-muted-foreground mb-3">
                    <Search className="size-4" />
                    <span className="text-sm">Search commands...</span>
                  </div>
                  <div className="space-y-1">
                    {["GitHub: Create Issue", "VS Code: Open File", "Spotify: Play/Pause"].map((cmd, i) => (
                      <div
                        key={cmd}
                        className={`flex items-center gap-3 px-3 py-2 rounded-md text-xs ${
                          i === 0 ? "bg-muted text-foreground" : "text-muted-foreground"
                        }`}
                      >
                        <div className="size-5 rounded bg-muted/50" />
                        <span>{cmd}</span>
                        {i === 0 && <ChevronRight className="size-3 ml-auto text-muted-foreground" />}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Code Examples ────────────────────────────────────────────────── */}
      <section id="examples" className="mx-auto max-w-5xl px-6 pb-20">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold text-foreground mb-2">Integration examples</h2>
          <p className="text-sm text-muted-foreground">Copy and paste to get started quickly</p>
        </div>

        <div className="rounded-xl border border-border bg-card/60 overflow-hidden">
          {/* Tabs */}
          <div className="flex items-center gap-1 px-4 py-3 border-b border-border bg-muted/20 overflow-x-auto">
            {snippetTabs.map(({ key, label, icon }) => (
              <button
                key={key}
                onClick={() => setActiveSnippet(key)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs transition-all ${
                  activeSnippet === key
                    ? "bg-muted text-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                {icon}
                {label}
              </button>
            ))}
          </div>

          {/* Code */}
          <div className="relative">
            <button
              onClick={() => handleCopySnippet(activeSnippet)}
              className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
            >
              <AnimatePresence mode="wait">
                {copiedSnippet === activeSnippet ? (
                  <motion.span
                    key="copied"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="inline-flex items-center gap-1 text-green-500"
                  >
                    <Check className="size-3" />
                    Copied
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="inline-flex items-center gap-1"
                  >
                    <Copy className="size-3" />
                    Copy
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <pre className="p-6 text-xs font-mono text-muted-foreground leading-relaxed overflow-x-auto max-h-[400px] overflow-y-auto">
              <code>{snippets[activeSnippet]}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* ── API Reference ────────────────────────────────────────────────── */}
      <section id="api" className="mx-auto max-w-5xl px-6 pb-20">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold text-foreground mb-2">API Reference</h2>
          <p className="text-sm text-muted-foreground">Complete documentation for all configuration options</p>
        </div>

        <div className="space-y-8">
          <PropsTable
            title="GlobalSearchConfig"
            description="Top-level configuration passed to GlobalSearchProvider."
            props={configProps}
          />
          <PropsTable
            title="GlobalSearchSection<T>"
            description="Defines a section inside the palette. The generic T is your domain type."
            props={sectionProps}
          />
          <PropsTable
            title="GlobalSearchItem"
            description="The normalized item shape rendered in the palette."
            props={itemProps}
          />
        </div>
      </section>

      {/* ── Resolver Types ───────────────────────────────────────────────── */}
      <section className="mx-auto max-w-5xl px-6 pb-20">
        <h2 className="text-lg font-semibold text-foreground mb-2">Resolver patterns</h2>
        <p className="text-sm text-muted-foreground mb-6">Three ways to provide data to a section</p>

        <div className="grid gap-4 sm:grid-cols-3">
          {[
            {
              title: "Static array",
              code: "resolver: items",
              desc: "Pass a plain array. Items are available immediately on mount.",
            },
            {
              title: "Sync factory",
              code: "resolver: () => getItems()",
              desc: "A function that returns items synchronously. Called on mount.",
            },
            {
              title: "Async factory",
              code: "resolver: async () => fetch(...)",
              desc: "Returns a Promise. Shows a loading skeleton while resolving.",
            },
          ].map(({ title, code, desc }) => (
            <div key={title} className="rounded-xl border border-border bg-card/40 p-5">
              <h3 className="text-sm font-medium text-foreground mb-2">{title}</h3>
              <code className="text-[11px] font-mono text-muted-foreground bg-muted/50 px-2.5 py-1.5 rounded-md block mb-3">
                {code}
              </code>
              <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Hooks Reference ──────────────────────────────────────────────── */}
      <section className="mx-auto max-w-5xl px-6 pb-20">
        <h2 className="text-lg font-semibold text-foreground mb-2">Available hooks</h2>
        <p className="text-sm text-muted-foreground mb-6">Access search state and actions from any child component</p>

        <div className="rounded-xl border border-border bg-card/40 overflow-hidden overflow-x-auto">
          <table className="w-full text-xs min-w-[600px]">
            <thead>
              <tr className="border-b border-border bg-muted/20">
                <th className="text-left px-5 py-3 font-medium text-foreground">Hook</th>
                <th className="text-left px-5 py-3 font-medium text-foreground">Returns</th>
                <th className="text-left px-5 py-3 font-medium text-foreground">Use case</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                { hook: "useGlobalSearch()", returns: "Full context value", use: "Access state, actions (open, close, setQuery), items, and drill-down functions." },
                { hook: "useGlobalSearchState()", returns: "State slice", use: "Read-only access to query, selectedId, sections, subPageStack." },
                { hook: "useGlobalSearchSections()", returns: "Filtered sections", use: "Get the current filtered & ranked section states." },
                { hook: "useRecentSearches(key, max)", returns: "{ recents, addRecent, clearRecents }", use: "Manage recent search history in localStorage." },
              ].map(({ hook, returns, use }) => (
                <tr key={hook} className="hover:bg-muted/10 transition-colors">
                  <td className="px-5 py-3 font-mono text-muted-foreground whitespace-nowrap">{hook}</td>
                  <td className="px-5 py-3 text-muted-foreground">{returns}</td>
                  <td className="px-5 py-3 text-muted-foreground">{use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Component Tree ───────────────────────────────────────────────── */}
      <section className="mx-auto max-w-5xl px-6 pb-20">
        <h2 className="text-lg font-semibold text-foreground mb-2">Component architecture</h2>
        <p className="text-sm text-muted-foreground mb-6">Use the pre-built shell or compose your own layout</p>

        <div className="rounded-xl border border-border bg-card/40 p-6">
          <pre className="text-xs font-mono text-muted-foreground leading-loose overflow-x-auto">
{`<GlobalSearchProvider config={config}>   // State management
  <SearchThemeProvider theme={theme}>    // Theme context
    <ShortcutProvider>                   // Keyboard shortcuts

      <GlobalSearchShell />              // Full pre-built palette
      
      // ─── or compose your own ───
      
      <GlobalSearchInput />              // Search input
      <GlobalSearchSectionList />        // All sections
      <GlobalSearchSectionComponent />   // Single section
      <GlobalSearchCommandItem />        // Single item row
      <GlobalSearchSubPageHeader />      // Back button for sub-pages
      <GlobalSearchEmptyState />         // No results view
      <GlobalSearchLoadingState />       // Skeleton loader
      <GlobalSearchFooter />             // Keyboard hint footer

    </ShortcutProvider>
  </SearchThemeProvider>
</GlobalSearchProvider>`}
          </pre>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────────── */}
      <footer className="border-t border-border py-10 text-center">
        <div className="flex flex-col items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center size-6 rounded-lg bg-foreground">
              <Command className="size-3 text-background" />
            </div>
            <span className="text-sm font-semibold text-foreground">Command Palette</span>
          </div>
          <p className="text-xs text-muted-foreground max-w-md">
            A flexible, accessible command palette component for React applications. Built with TypeScript, Framer Motion, and Tailwind CSS.
          </p>
          <button
            onClick={() => navigate("/tasks")}
            className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors mt-2"
          >
            Try the full demo
            <ArrowRight className="size-3" />
          </button>
        </div>
      </footer>

      {/* ── Search Modal ─────────────────────────────────────────────────── */}
      <GlobalSearchProvider config={config} defaultOpen={false}>
        <SearchThemeProvider theme={theme}>
          <ShortcutProvider>
            <AnimatePresence>
              {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="absolute inset-0 bg-background/60 backdrop-blur-sm"
                    onClick={handleClose}
                  />
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: 10 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="relative z-10"
                  >
                    <GlobalSearchShell closing={closing} />
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </ShortcutProvider>
        </SearchThemeProvider>
      </GlobalSearchProvider>
    </div>
  );
};

// ── Props Table Component ─────────────────────────────────────────────────

function PropsTable({
  title,
  description,
  props,
}: {
  title: string;
  description: string;
  props: { name: string; type: string; required: boolean; desc: string }[];
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-foreground mb-1 font-mono">{title}</h3>
      <p className="text-xs text-muted-foreground mb-4">{description}</p>
      <div className="rounded-xl border border-border bg-card/40 overflow-hidden overflow-x-auto">
        <table className="w-full text-xs min-w-[600px]">
          <thead>
            <tr className="border-b border-border bg-muted/20">
              <th className="text-left px-5 py-3 font-medium text-foreground">Prop</th>
              <th className="text-left px-5 py-3 font-medium text-foreground">Type</th>
              <th className="text-left px-5 py-3 font-medium text-foreground w-10">Req</th>
              <th className="text-left px-5 py-3 font-medium text-foreground">Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {props.map((p) => (
              <tr key={p.name} className="hover:bg-muted/10 transition-colors">
                <td className="px-5 py-3 font-mono text-foreground whitespace-nowrap">{p.name}</td>
                <td className="px-5 py-3 font-mono text-muted-foreground whitespace-nowrap text-[10px]">{p.type}</td>
                <td className="px-5 py-3 text-center">
                  {p.required ? (
                    <span className="text-foreground">Yes</span>
                  ) : (
                    <span className="text-muted-foreground/40">-</span>
                  )}
                </td>
                <td className="px-5 py-3 text-muted-foreground">{p.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Index;
