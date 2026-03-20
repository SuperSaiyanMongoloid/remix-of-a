/**
 * Format a shortcut key array into a display string
 */
export function formatShortcut(keys: string[]): string {
  return keys
    .map((k) => {
      switch (k.toLowerCase()) {
        case "mod":
        case "meta":
        case "cmd":
          return "⌘";
        case "ctrl":
        case "control":
          return "⌃";
        case "alt":
        case "option":
          return "⌥";
        case "shift":
          return "⇧";
        case "enter":
        case "return":
          return "↵";
        case "escape":
        case "esc":
          return "⎋";
        case "backspace":
          return "⌫";
        case "tab":
          return "⇥";
        case "arrowup":
          return "↑";
        case "arrowdown":
          return "↓";
        case "arrowleft":
          return "←";
        case "arrowright":
          return "→";
        default:
          return k.toUpperCase();
      }
    })
    .join("");
}
