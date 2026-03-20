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
import { Settings, X } from "lucide-react";

const Index = () => {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // ── Theme overrides ─────────────────────────────────────────────────
  const [translucent, setTranslucent] = useState(true);
  const [showDetailPanel, setShowDetailPanel] = useState(true);
  const [radius, setRadius] = useState("0.5");
  const [maxWidth, setMaxWidth] = useState("920");
  const [maxHeight, setMaxHeight] = useState("480");
  const [overlayOpacity, setOverlayOpacity] = useState(0.5);
  const [overlayBlur, setOverlayBlur] = useState("4");

  const theme: GlobalSearchTheme = {
    translucent,
    showDetailPanel,
    radius: `${radius}rem`,
    maxWidth: `${maxWidth}px`,
    maxHeight: `${maxHeight}px`,
    overlayOpacity,
    overlayBlur: `${overlayBlur}px`,
  };

  const config: GlobalSearchConfig = {
    sections: [...searchSections, asyncExampleSection],
    placeholder: "Search commands...",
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

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      style={{
        background:
          "radial-gradient(ellipse at 80% 80%, hsl(0 0% 15%) 0%, hsl(0 0% 6%) 70%)",
      }}
    >
      <GlobalSearchProvider config={config} defaultOpen={false}>
        <SearchThemeProvider theme={theme}>
          <ShortcutProvider>
            {!open && (
              <div onClick={() => setOpen(true)}>
                <GlobalSearchTrigger label="Open Search" />
              </div>
            )}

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

      {/* Settings toggle */}
      <button
        onClick={() => setSettingsOpen(!settingsOpen)}
        className="fixed bottom-5 right-5 z-[60] p-2.5 rounded-full bg-card/80 backdrop-blur border border-border text-muted-foreground hover:text-foreground hover:bg-card transition-all shadow-lg active:scale-95"
        aria-label="Toggle settings"
      >
        <Settings className="size-4" />
      </button>

      {/* Settings panel */}
      {settingsOpen && (
        <div className="fixed bottom-16 right-5 z-[60] w-72 rounded-lg border border-border bg-card/90 backdrop-blur-xl shadow-2xl shadow-black/40 animate-scale-in overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-border">
            <span className="text-sm font-medium text-foreground">Theme Settings</span>
            <button onClick={() => setSettingsOpen(false)} className="text-muted-foreground hover:text-foreground transition-colors">
              <X className="size-3.5" />
            </button>
          </div>

          <div className="p-4 space-y-4 max-h-[60vh] overflow-y-auto">
            {/* Toggles */}
            <SettingToggle label="Translucent" value={translucent} onChange={setTranslucent} />
            <SettingToggle label="Detail Panel" value={showDetailPanel} onChange={setShowDetailPanel} />

            {/* Sliders */}
            <SettingSlider label="Border Radius" value={radius} onChange={setRadius} min={0} max={2} step={0.125} unit="rem" />
            <SettingSlider label="Max Width" value={maxWidth} onChange={setMaxWidth} min={500} max={1200} step={10} unit="px" />
            <SettingSlider label="Max Height" value={maxHeight} onChange={setMaxHeight} min={300} max={800} step={10} unit="px" />
            <SettingSlider label="Overlay Opacity" value={String(overlayOpacity)} onChange={(v) => setOverlayOpacity(Number(v))} min={0} max={1} step={0.05} unit="" />
            <SettingSlider label="Overlay Blur" value={overlayBlur} onChange={setOverlayBlur} min={0} max={20} step={1} unit="px" />
          </div>
        </div>
      )}
    </div>
  );
};

// ── Setting Components ────────────────────────────────────────────────────

function SettingToggle({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs text-muted-foreground">{label}</span>
      <button
        onClick={() => onChange(!value)}
        className={`relative w-8 h-[18px] rounded-full transition-colors ${
          value ? "bg-primary" : "bg-muted"
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 size-3.5 rounded-full bg-foreground transition-transform ${
            value ? "translate-x-3.5" : ""
          }`}
        />
      </button>
    </div>
  );
}

function SettingSlider({
  label,
  value,
  onChange,
  min,
  max,
  step,
  unit,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  min: number;
  max: number;
  step: number;
  unit: string;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className="text-[10px] tabular-nums text-muted-foreground/70 font-mono">
          {value}{unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-1 bg-muted rounded-full appearance-none cursor-pointer accent-primary [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:size-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-foreground [&::-webkit-slider-thumb]:shadow-sm"
      />
    </div>
  );
}

export default Index;
