export type Command = {
  id: string;
  title: string;
  source: string;
  icon: string; // path to image
  type: "Command";
};

export type CommandGroup = {
  label: string;
  commands: Command[];
};

export const commandGroups: CommandGroup[] = [
  {
    label: "Favorites",
    commands: [
      { id: "fav-1", title: "Create Branch", source: "Github", icon: "/extensions/github.webp", type: "Command" },
      { id: "fav-2", title: "Recently Played", source: "Spotify", icon: "/extensions/spotify.webp", type: "Command" },
      { id: "fav-3", title: "Pick Color from Screen", source: "Color Picker", icon: "/extensions/color-picker.webp", type: "Command" },
    ],
  },
  {
    label: "Suggestions",
    commands: [
      { id: "sug-1", title: "Search Files", source: "VSCode", icon: "/extensions/vscode.webp", type: "Command" },
    ],
  },
  {
    label: "Commands",
    commands: [
      { id: "cmd-1", title: "Create Issue", source: "Github", icon: "/extensions/github.webp", type: "Command" },
      { id: "cmd-2", title: "Create Pull Request", source: "Github", icon: "/extensions/github.webp", type: "Command" },
      { id: "cmd-3", title: "Create Branch", source: "Github", icon: "/extensions/github.webp", type: "Command" },
      { id: "cmd-4", title: "Notifications", source: "Github", icon: "/extensions/github.webp", type: "Command" },
      { id: "cmd-5", title: "Open Repository", source: "Github", icon: "/extensions/github.webp", type: "Command" },
      { id: "cmd-6", title: "My Issues", source: "Github", icon: "/extensions/github.webp", type: "Command" },
      { id: "cmd-7", title: "My Pull Requests", source: "Github", icon: "/extensions/github.webp", type: "Command" },
      { id: "cmd-8", title: "Search Repositories", source: "Github", icon: "/extensions/github.webp", type: "Command" },
      { id: "cmd-9", title: "Open File", source: "VSCode", icon: "/extensions/vscode.webp", type: "Command" },
      { id: "cmd-10", title: "Open Folder", source: "VSCode", icon: "/extensions/vscode.webp", type: "Command" },
      { id: "cmd-11", title: "Open Recent", source: "VSCode", icon: "/extensions/vscode.webp", type: "Command" },
      { id: "cmd-12", title: "New File", source: "VSCode", icon: "/extensions/vscode.webp", type: "Command" },
      { id: "cmd-13", title: "New Window", source: "VSCode", icon: "/extensions/vscode.webp", type: "Command" },
      { id: "cmd-14", title: "Open Settings", source: "VSCode", icon: "/extensions/vscode.webp", type: "Command" },
      { id: "cmd-15", title: "Open Command Palette", source: "VSCode", icon: "/extensions/vscode.webp", type: "Command" },
      { id: "cmd-16", title: "Open Terminal", source: "VSCode", icon: "/extensions/vscode.webp", type: "Command" },
      { id: "cmd-17", title: "Search Files", source: "VSCode", icon: "/extensions/vscode.webp", type: "Command" },
      { id: "cmd-18", title: "Git Status", source: "VSCode", icon: "/extensions/vscode.webp", type: "Command" },
      { id: "cmd-19", title: "Play/Pause", source: "Spotify", icon: "/extensions/spotify.webp", type: "Command" },
      { id: "cmd-20", title: "Next Track", source: "Spotify", icon: "/extensions/spotify.webp", type: "Command" },
      { id: "cmd-21", title: "Previous Track", source: "Spotify", icon: "/extensions/spotify.webp", type: "Command" },
      { id: "cmd-22", title: "Toggle Shuffle", source: "Spotify", icon: "/extensions/spotify.webp", type: "Command" },
      { id: "cmd-23", title: "Toggle Repeat", source: "Spotify", icon: "/extensions/spotify.webp", type: "Command" },
      { id: "cmd-24", title: "Volume Up", source: "Spotify", icon: "/extensions/spotify.webp", type: "Command" },
      { id: "cmd-25", title: "Volume Down", source: "Spotify", icon: "/extensions/spotify.webp", type: "Command" },
      { id: "cmd-26", title: "Mute", source: "Spotify", icon: "/extensions/spotify.webp", type: "Command" },
      { id: "cmd-27", title: "Search Music", source: "Spotify", icon: "/extensions/spotify.webp", type: "Command" },
      { id: "cmd-28", title: "Currently Playing", source: "Spotify", icon: "/extensions/spotify.webp", type: "Command" },
      { id: "cmd-29", title: "Liked Songs", source: "Spotify", icon: "/extensions/spotify.webp", type: "Command" },
      { id: "cmd-30", title: "Recently Played", source: "Spotify", icon: "/extensions/spotify.webp", type: "Command" },
      { id: "cmd-31", title: "Pick Color from Screen", source: "Color Picker", icon: "/extensions/color-picker.webp", type: "Command" },
      { id: "cmd-32", title: "Generate Color Palette", source: "Color Picker", icon: "/extensions/color-picker.webp", type: "Command" },
      { id: "cmd-33", title: "Convert Color Formats", source: "Color Picker", icon: "/extensions/color-picker.webp", type: "Command" },
      { id: "cmd-34", title: "Color Accessibility Checker", source: "Color Picker", icon: "/extensions/color-picker.webp", type: "Command" },
      { id: "cmd-35", title: "Kill Process", source: "Kill Process", icon: "/extensions/kill-process.webp", type: "Command" },
    ],
  },
];
