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
import { ArrowRight, Search, Layers, Zap, Code2, Box, Palette, Settings, Puzzle, BookOpen } from "lucide-react";

// ── Code snippets ───────────────────────────────────────────────────────────

const snippets = {
  basic: `import {
  GlobalSearchProvider, SearchThemeProvider,
  ShortcutProvider, GlobalSearchShell,
} from "@/components/global-search";

const config = {
  sections: [
    {
      id: "tasks",
      title: "Tasks",
      resolver: myTasks,         // Task[]
      normalize: (t) => ({       // Task → GlobalSearchItem
        id: t.id,
        label: t.title,
        description: t.body,
        type: t.status,
        keywords: t.tags,
      }),
    },
  ],
  placeholder: "Search tasks…",
};

// Wrap your app
<GlobalSearchProvider config={config}>
  <SearchThemeProvider theme={theme}>
    <ShortcutProvider>
      <GlobalSearchShell />
    </ShortcutProvider>
  </SearchThemeProvider>
</GlobalSearchProvider>`,

  asyncResolver: `// Fetch from any REST API — no fake delays
const section: GlobalSearchSection = {
  id: "api-todos",
  title: "API Todos",
  priority: 2,
  resolver: async () => {
    const res = await fetch(
      "https://jsonplaceholder.typicode.com/todos?_limit=10"
    );
    const todos = await res.json();
    return todos.map((t) => ({
      id: \`todo-\${t.id}\`,
      label: t.title,
      type: t.completed ? "Done" : "To Do",
      source: "API",
    }));
  },
};`,

  normalize: `// Map any domain type to GlobalSearchItem
type User = { id: number; name: string; email: string; role: string };

const userSection: GlobalSearchSection<User> = {
  id: "users",
  title: "Team Members",
  resolver: fetchUsers,           // () => Promise<User[]>
  normalize: (user) => ({
    id: \`user-\${user.id}\`,
    label: user.name,
    description: user.email,
    type: user.role,
    source: "Directory",
    keywords: [user.email, user.role],
    action: () => navigate(\`/users/\${user.id}\`),
  }),
};`,

  theme: `const theme: GlobalSearchTheme = {
  // Dimensions
  maxWidth: "860px",
  maxHeight: "460px",
  radius: "0.75rem",

  // Behaviour
  translucent: true,           // frosted-glass backdrop
  showDetailPanel: true,       // right-side preview

  // Overlay
  overlayOpacity: 0.6,
  overlayBlur: "8px",

  // Color overrides (HSL)
  colors: {
    background: "0 0% 10%",
    accent: "0 0% 18%",
    border: "0 0% 18%",
  },
};`,

  subPages: `// Items with children create drillable sub-pages
const section: GlobalSearchSection = {
  id: "extensions",
  title: "Extensions",
  resolver: [
    {
      id: "ext-github",
      label: "GitHub",
      type: "Extension",
      icon: "/icons/github.svg",
      children: [                // ← sub-page items
        { id: "gh-1", label: "Create Issue", type: "Command" },
        { id: "gh-2", label: "Create PR", type: "Command" },
        { id: "gh-3", label: "Notifications", type: "Command" },
      ],
    },
  ],
};`,

  customFilter: `// Override the default fuzzy filter per section
const section: GlobalSearchSection = {
  id: "exact-match",
  title: "Exact Match",
  resolver: items,
  filter: (item, query) => {
    if (!query) return true;
    return item.label
      .toLowerCase()
      .includes(query.toLowerCase());
  },
};`,
};

// ── Props reference data ────────────────────────────────────────────────────

const configProps = [
  { name: "sections", type: "GlobalSearchSection[]", required: true, desc: "Array of section definitions. Each section has its own resolver, priority, and optional normalize/filter functions." },
  { name: "placeholder", type: "string", required: false, desc: "Placeholder text for the search input." },
  { name: "theme", type: "GlobalSearchTheme", required: false, desc: "Visual theme overrides — dimensions, colors, translucency, detail panel." },
  { name: "closeOnSelect", type: "boolean", required: false, desc: "Close the palette when an item is selected. Default: true." },
  { name: "debounceMs", type: "number", required: false, desc: "Debounce delay for search input. Default: 0 (instant)." },
  { name: "triggerShortcut", type: "string", required: false, desc: "Keyboard shortcut to open the palette." },
  { name: "maxRecentSearches", type: "number", required: false, desc: "Max recent items to remember. Default: 5." },
  { name: "showRecentSearches", type: "boolean", required: false, desc: "Show recent searches section. Default: true." },
  { name: "recentSearchesKey", type: "string", required: false, desc: "localStorage key for recent searches persistence." },
];

const sectionProps = [
  { name: "id", type: "string", required: true, desc: "Unique identifier for this section." },
  { name: "title", type: "string", required: false, desc: "Display heading for the section." },
  { name: "priority", type: "number", required: false, desc: "Sort order — lower numbers appear first." },
  { name: "resolver", type: "T[] | () => T[] | () => Promise<T[]>", required: true, desc: "Data source — static array, sync factory, or async fetcher." },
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
  { name: "shortcut", type: "string[]", required: false, desc: "Keyboard shortcut hint, e.g. ['⌘', 'K']." },
  { name: "action", type: "() => void", required: false, desc: "Callback when item is selected." },
  { name: "href", type: "string", required: false, desc: "URL to navigate to on selection." },
  { name: "keywords", type: "string[]", required: false, desc: "Extra search terms for matching." },
  { name: "meta", type: "Record<string, unknown>", required: false, desc: "Arbitrary metadata for custom rendering." },
  { name: "children", type: "GlobalSearchItem[]", required: false, desc: "Sub-items — creates a drillable sub-page." },
];

const themeProps = [
  { name: "maxWidth", type: "string", required: false, desc: "Maximum width of the palette (CSS value)." },
  { name: "maxHeight", type: "string", required: false, desc: "Maximum height of the palette." },
  { name: "radius", type: "string", required: false, desc: "Border radius." },
  { name: "translucent", type: "boolean", required: false, desc: "Enable frosted-glass backdrop." },
  { name: "showDetailPanel", type: "boolean", required: false, desc: "Show the right-hand preview panel." },
  { name: "overlayOpacity", type: "number", required: false, desc: "Background overlay opacity (0–1)." },
  { name: "overlayBlur", type: "string", required: false, desc: "Overlay backdrop-blur value." },
  { name: "colors", type: "object", required: false, desc: "HSL color overrides: background, foreground, muted, accent, border, etc." },
  { name: "shadow", type: "string", required: false, desc: "Custom box-shadow." },
  { name: "spacing", type: "string", required: false, desc: "Base spacing unit." },
  { name: "iconSize", type: "string", required: false, desc: "Item icon dimensions." },
];

// ── Component ───────────────────────────────────────────────────────────────

const Index = () => {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [activeSnippet, setActiveSnippet] = useState<keyof typeof snippets>("basic");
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

  const snippetTabs: { key: keyof typeof snippets; label: string }[] = [
    { key: "basic", label: "Basic setup" },
    { key: "asyncResolver", label: "Async / API" },
    { key: "normalize", label: "Normalize" },
    { key: "theme", label: "Theme" },
    { key: "subPages", label: "Sub-pages" },
    { key: "customFilter", label: "Custom filter" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* ── Nav ───────────────────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto max-w-5xl flex items-center justify-between px-6 h-12">
          <span className="text-sm font-semibold tracking-tight text-foreground">Global Search</span>
          <div className="flex items-center gap-4">
            <a href="#api" className="text-xs text-muted-foreground hover:text-foreground transition-colors">API Reference</a>
            <a href="#examples" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Examples</a>
            <button
              onClick={() => navigate("/tasks")}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Live Demo →
            </button>
          </div>
        </div>
      </nav>

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="relative flex flex-col items-center justify-center px-6 pt-20 pb-14 text-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,hsl(0_0%_16%)_0%,transparent_60%)]" />
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-muted/40 px-3 py-1 text-[11px] text-muted-foreground mb-6 ring-1 ring-border">
            <Box className="size-3" />
            Drop-in React Component
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground leading-[1.1] text-balance">
            A command palette for any React app
          </h1>
          <p className="mt-4 text-sm text-muted-foreground max-w-lg mx-auto leading-relaxed text-pretty">
            Sections, async resolvers, sub-pages, keyboard nav, detail panel, and full theme control. Works with any data shape — bring your own API.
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
      <section className="mx-auto max-w-5xl px-6 pb-16">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Layers, title: "Section-based", body: "Group items into independent sections, each with its own data source and priority." },
            { icon: Zap, title: "Real API support", body: "Async resolvers fetch from any REST API. Loading states and errors are handled automatically." },
            { icon: Code2, title: "Any data shape", body: "Pass a normalize function to map Tasks, Users, Notes — anything — to search items." },
            { icon: Palette, title: "Full theming", body: "Control dimensions, colors, translucency, border radius, shadows, and the detail panel." },
            { icon: Puzzle, title: "Sub-pages", body: "Items with children create drillable sub-pages with breadcrumb navigation." },
            { icon: Settings, title: "Custom filters", body: "Override the default fuzzy matcher per section with your own filter logic." },
            { icon: BookOpen, title: "Recent searches", body: "Automatically remembers recent selections with configurable persistence." },
            { icon: Search, title: "Keyboard-first", body: "Full keyboard navigation with ↑↓ arrows, Enter to select, Esc to close, ⌘K to toggle." },
          ].map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-lg border border-border bg-card/40 p-4 hover:bg-card/60 transition-colors">
              <Icon className="size-4 text-muted-foreground mb-2.5" />
              <h3 className="text-xs font-medium text-foreground">{title}</h3>
              <p className="mt-1 text-[11px] text-muted-foreground leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Code examples ────────────────────────────────────────────────── */}
      <section id="examples" className="mx-auto max-w-5xl px-6 pb-16">
        <h2 className="text-lg font-semibold text-foreground mb-1">Code examples</h2>
        <p className="text-xs text-muted-foreground mb-5">Each tab shows a different integration pattern.</p>

        <div className="rounded-lg border border-border bg-card/60 overflow-hidden">
          <div className="flex items-center gap-1 px-4 py-2 border-b border-border bg-muted/20 overflow-x-auto">
            {snippetTabs.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setActiveSnippet(key)}
                className={`shrink-0 px-3 py-1 rounded-md text-[11px] transition-colors active:scale-[0.97] ${
                  activeSnippet === key
                    ? "bg-muted text-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <pre className="p-5 text-xs font-mono text-muted-foreground leading-relaxed overflow-x-auto max-h-[400px] overflow-y-auto">
            <code>{snippets[activeSnippet]}</code>
          </pre>
        </div>
      </section>

      {/* ── API Reference ────────────────────────────────────────────────── */}
      <section id="api" className="mx-auto max-w-5xl px-6 pb-16">
        <h2 className="text-lg font-semibold text-foreground mb-6">API Reference</h2>

        <div className="space-y-10">
          <PropsTable title="GlobalSearchConfig" description="Top-level configuration passed to GlobalSearchProvider." props={configProps} />
          <PropsTable title="GlobalSearchSection<T>" description="Defines a section inside the palette. The generic T is your domain type." props={sectionProps} />
          <PropsTable title="GlobalSearchItem" description="The normalized item shape rendered in the palette. Your normalize function maps to this." props={itemProps} />
          <PropsTable title="GlobalSearchTheme" description="Visual customization. All CSS values are strings, colors are HSL." props={themeProps} />
        </div>
      </section>

      {/* ── Resolver types ───────────────────────────────────────────────── */}
      <section className="mx-auto max-w-5xl px-6 pb-16">
        <h2 className="text-lg font-semibold text-foreground mb-1">Resolver types</h2>
        <p className="text-xs text-muted-foreground mb-5">Three ways to provide data to a section.</p>

        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { title: "Static array", code: "resolver: items", desc: "Pass a plain array. Items are available immediately." },
            { title: "Sync factory", code: "resolver: () => getItems()", desc: "A function that returns items synchronously. Called on mount." },
            { title: "Async factory", code: "resolver: async () => fetch(…)", desc: "Returns a Promise. Shows a loading state while resolving." },
          ].map(({ title, code, desc }) => (
            <div key={title} className="rounded-lg border border-border bg-card/40 p-4">
              <h3 className="text-xs font-medium text-foreground mb-1">{title}</h3>
              <code className="text-[11px] font-mono text-muted-foreground bg-muted/40 px-2 py-1 rounded block mb-2">{code}</code>
              <p className="text-[11px] text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Hooks & Context ──────────────────────────────────────────────── */}
      <section className="mx-auto max-w-5xl px-6 pb-16">
        <h2 className="text-lg font-semibold text-foreground mb-1">Hooks</h2>
        <p className="text-xs text-muted-foreground mb-5">Access search state and actions from any child component.</p>

        <div className="rounded-lg border border-border bg-card/40 overflow-hidden">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/20">
                <th className="text-left px-4 py-2.5 font-medium text-foreground">Hook</th>
                <th className="text-left px-4 py-2.5 font-medium text-foreground">Returns</th>
                <th className="text-left px-4 py-2.5 font-medium text-foreground">Use case</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {[
                { hook: "useGlobalSearch()", returns: "Full context value", use: "Access state, actions (open, close, setQuery), items, and drill-down functions." },
                { hook: "useGlobalSearchState()", returns: "State slice", use: "Read-only access to query, selectedId, sections, subPageStack." },
                { hook: "useGlobalSearchSections()", returns: "Filtered sections", use: "Get the current filtered & ranked section states." },
                { hook: "useGlobalSearchKeyboard()", returns: "void (side-effect)", use: "Attach keyboard listeners for ↑↓ navigation, Enter, Esc." },
                { hook: "useRecentSearches(key, max)", returns: "{ recents, addRecent, clearRecents }", use: "Manage recent search history in localStorage." },
              ].map(({ hook, returns, use }) => (
                <tr key={hook}>
                  <td className="px-4 py-2.5 font-mono text-muted-foreground whitespace-nowrap">{hook}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{returns}</td>
                  <td className="px-4 py-2.5 text-muted-foreground">{use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Component tree ───────────────────────────────────────────────── */}
      <section className="mx-auto max-w-5xl px-6 pb-16">
        <h2 className="text-lg font-semibold text-foreground mb-1">Component tree</h2>
        <p className="text-xs text-muted-foreground mb-5">All components are composable — use the shell or assemble your own layout.</p>

        <div className="rounded-lg border border-border bg-card/40 p-5">
          <pre className="text-xs font-mono text-muted-foreground leading-loose">
{`<GlobalSearchProvider config={config}>   ← State management
  <SearchThemeProvider theme={theme}>    ← Theme context
    <ShortcutProvider>                   ← ⌘K keyboard shortcut

      <GlobalSearchShell />              ← Full pre-built palette
      ─── or compose your own ───
      <GlobalSearchInput />              ← Search input
      <GlobalSearchSectionList />        ← All sections
      <GlobalSearchSectionComponent />   ← Single section
      <GlobalSearchCommandItem />        ← Single item row
      <GlobalSearchSubPageHeader />      ← Back button for sub-pages
      <GlobalSearchEmptyState />         ← No results view
      <GlobalSearchLoadingState />       ← Skeleton loader
      <GlobalSearchFooter />             ← Keyboard hint footer

    </ShortcutProvider>
  </SearchThemeProvider>
</GlobalSearchProvider>`}
          </pre>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────────── */}
      <footer className="border-t border-border py-8 text-center">
        <button
          onClick={() => navigate("/tasks")}
          className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          See it in action — Tasks & Notes Demo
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

// ── Props table component ─────────────────────────────────────────────────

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
      <h3 className="text-sm font-semibold text-foreground mb-0.5 font-mono">{title}</h3>
      <p className="text-xs text-muted-foreground mb-3">{description}</p>
      <div className="rounded-lg border border-border bg-card/40 overflow-hidden overflow-x-auto">
        <table className="w-full text-xs min-w-[600px]">
          <thead>
            <tr className="border-b border-border bg-muted/20">
              <th className="text-left px-4 py-2 font-medium text-foreground">Prop</th>
              <th className="text-left px-4 py-2 font-medium text-foreground">Type</th>
              <th className="text-left px-4 py-2 font-medium text-foreground w-8">Req</th>
              <th className="text-left px-4 py-2 font-medium text-foreground">Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {props.map((p) => (
              <tr key={p.name}>
                <td className="px-4 py-2 font-mono text-foreground whitespace-nowrap">{p.name}</td>
                <td className="px-4 py-2 font-mono text-muted-foreground whitespace-nowrap">{p.type}</td>
                <td className="px-4 py-2 text-center">{p.required ? <span className="text-foreground">✓</span> : <span className="text-muted-foreground/40">—</span>}</td>
                <td className="px-4 py-2 text-muted-foreground">{p.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Index;
