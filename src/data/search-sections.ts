import type { GlobalSearchItem, GlobalSearchSection } from "@/components/global-search";

// ── Static command data ─────────────────────────────────────────────────────

const commands: GlobalSearchItem[] = [
  {
    id: "fav-1", label: "Create Branch", source: "Github", icon: "/extensions/github.webp", type: "Command",
    description: "Create a new Git branch from the current HEAD or a specified commit.",
  },
  {
    id: "fav-2", label: "Recently Played", source: "Spotify", icon: "/extensions/spotify.webp", type: "Command",
    description: "View your recently played tracks, albums, and podcasts.",
  },
  {
    id: "fav-3", label: "Pick Color from Screen", source: "Color Picker", icon: "/extensions/color-picker.webp", type: "Command",
    description: "Use an eyedropper tool to sample any color from your screen.",
  },
  {
    id: "sug-1", label: "Search Files", source: "VSCode", icon: "/extensions/vscode.webp", type: "Command",
    description: "Quickly find and open files in your workspace by name.",
  },
  // Github commands with sub-pages
  {
    id: "cmd-github", label: "GitHub", source: "Github", icon: "/extensions/github.webp", type: "Extension",
    description: "Manage GitHub repositories, issues, PRs and more.",
    children: [
      { id: "cmd-1", label: "Create Issue", source: "Github", icon: "/extensions/github.webp", type: "Command", description: "Open a new issue on any of your GitHub repositories." },
      { id: "cmd-2", label: "Create Pull Request", source: "Github", icon: "/extensions/github.webp", type: "Command", description: "Start a new pull request from the current branch." },
      { id: "cmd-3", label: "Create Branch", source: "Github", icon: "/extensions/github.webp", type: "Command", description: "Create a new Git branch." },
      { id: "cmd-4", label: "Notifications", source: "Github", icon: "/extensions/github.webp", type: "Command", description: "View and manage your GitHub notifications." },
      { id: "cmd-5", label: "Open Repository", source: "Github", icon: "/extensions/github.webp", type: "Command", description: "Browse and open any repository." },
      { id: "cmd-6", label: "My Issues", source: "Github", icon: "/extensions/github.webp", type: "Command", description: "List all issues assigned to you." },
      { id: "cmd-7", label: "My Pull Requests", source: "Github", icon: "/extensions/github.webp", type: "Command", description: "View all open pull requests." },
      { id: "cmd-8", label: "Search Repositories", source: "Github", icon: "/extensions/github.webp", type: "Command", description: "Search across GitHub for repositories." },
    ],
  },
  // VSCode commands with sub-pages
  {
    id: "cmd-vscode", label: "VS Code", source: "VSCode", icon: "/extensions/vscode.webp", type: "Extension",
    description: "VS Code editor commands — files, settings, terminal, and more.",
    children: [
      { id: "cmd-9", label: "Open File", source: "VSCode", icon: "/extensions/vscode.webp", type: "Command", description: "Open a specific file." },
      { id: "cmd-10", label: "Open Folder", source: "VSCode", icon: "/extensions/vscode.webp", type: "Command", description: "Open a folder as a workspace." },
      { id: "cmd-11", label: "Open Recent", source: "VSCode", icon: "/extensions/vscode.webp", type: "Command", description: "Reopen recently accessed files." },
      { id: "cmd-12", label: "New File", source: "VSCode", icon: "/extensions/vscode.webp", type: "Command", description: "Create a new untitled file." },
      { id: "cmd-13", label: "New Window", source: "VSCode", icon: "/extensions/vscode.webp", type: "Command", description: "Open a fresh VS Code window." },
      { id: "cmd-14", label: "Open Settings", source: "VSCode", icon: "/extensions/vscode.webp", type: "Command", description: "Open the settings editor." },
      { id: "cmd-15", label: "Open Terminal", source: "VSCode", icon: "/extensions/vscode.webp", type: "Command", description: "Open an integrated terminal." },
      { id: "cmd-16", label: "Search Files", source: "VSCode", icon: "/extensions/vscode.webp", type: "Command", description: "Find files across your workspace." },
      { id: "cmd-17", label: "Git Status", source: "VSCode", icon: "/extensions/vscode.webp", type: "Command", description: "View the current Git status." },
    ],
  },
  // Spotify with sub-pages
  {
    id: "cmd-spotify", label: "Spotify", source: "Spotify", icon: "/extensions/spotify.webp", type: "Extension",
    description: "Control Spotify playback and browse your library.",
    children: [
      { id: "cmd-19", label: "Play/Pause", source: "Spotify", icon: "/extensions/spotify.webp", type: "Command", description: "Toggle playback." },
      { id: "cmd-20", label: "Next Track", source: "Spotify", icon: "/extensions/spotify.webp", type: "Command", description: "Skip to the next track." },
      { id: "cmd-21", label: "Previous Track", source: "Spotify", icon: "/extensions/spotify.webp", type: "Command", description: "Go back to the previous track." },
      { id: "cmd-22", label: "Toggle Shuffle", source: "Spotify", icon: "/extensions/spotify.webp", type: "Command", description: "Enable or disable shuffle." },
      { id: "cmd-23", label: "Search Music", source: "Spotify", icon: "/extensions/spotify.webp", type: "Command", description: "Search Spotify's catalog." },
      { id: "cmd-24", label: "Liked Songs", source: "Spotify", icon: "/extensions/spotify.webp", type: "Command", description: "Browse your saved songs." },
      { id: "cmd-25", label: "Currently Playing", source: "Spotify", icon: "/extensions/spotify.webp", type: "Command", description: "Show the currently playing track." },
    ],
  },
  // Flat commands (no sub-page)
  { id: "cmd-31", label: "Pick Color from Screen", source: "Color Picker", icon: "/extensions/color-picker.webp", type: "Command", description: "Sample any pixel color." },
  { id: "cmd-32", label: "Generate Color Palette", source: "Color Picker", icon: "/extensions/color-picker.webp", type: "Command", description: "Generate harmonious palettes." },
  { id: "cmd-33", label: "Convert Color Formats", source: "Color Picker", icon: "/extensions/color-picker.webp", type: "Command", description: "Convert between HEX, RGB, HSL." },
  { id: "cmd-34", label: "Color Accessibility Checker", source: "Color Picker", icon: "/extensions/color-picker.webp", type: "Command", description: "Check color contrast ratios." },
  { id: "cmd-35", label: "Kill Process", source: "Kill Process", icon: "/extensions/kill-process.webp", type: "Command", description: "Find and terminate running processes." },
];

// ── Section definitions ─────────────────────────────────────────────────────

export const searchSections: GlobalSearchSection[] = [
  {
    id: "favorites",
    title: "Favorites",
    priority: 0,
    resolver: commands.filter((c) =>
      ["fav-1", "fav-2", "fav-3"].includes(c.id)
    ),
  },
  {
    id: "suggestions",
    title: "Suggestions",
    priority: 1,
    resolver: commands.filter((c) => c.id === "sug-1"),
  },
  {
    id: "commands",
    title: "Commands",
    priority: 2,
    resolver: commands.filter((c) => c.id.startsWith("cmd-")),
  },
];

/**
 * Async section — fetches real data from JSONPlaceholder API.
 */
export const asyncExampleSection: GlobalSearchSection = {
  id: "async-example",
  title: "API Posts",
  priority: 10,
  resolver: async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
    if (!res.ok) throw new Error(`API error: ${res.status}`);
    const posts: { id: number; title: string; body: string }[] = await res.json();
    return posts.map((p) => ({
      id: `post-${p.id}`,
      label: p.title,
      description: p.body,
      source: "JSONPlaceholder",
      type: "Post",
    }));
  },
};
