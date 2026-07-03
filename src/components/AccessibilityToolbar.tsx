import React from "react";
import { AccessibilityConfig } from "../types";
import { Sun, Moon, Type, Eye } from "lucide-react";

interface AccessibilityToolbarProps {
  config: AccessibilityConfig;
  onChange: (newConfig: AccessibilityConfig) => void;
}

export default function AccessibilityToolbar({ config, onChange }: AccessibilityToolbarProps) {
  const toggleDarkMode = () => {
    onChange({ ...config, darkMode: !config.darkMode });
    if (!config.darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const cycleFontSize = () => {
    let nextSize: "normal" | "large" | "extra-large" = "normal";
    if (config.fontSize === "normal") nextSize = "large";
    else if (config.fontSize === "large") nextSize = "extra-large";
    
    onChange({ ...config, fontSize: nextSize });
  };

  const toggleHighContrast = () => {
    onChange({ ...config, highContrast: !config.highContrast });
  };

  return (
    <div 
      id="accessibility-bar" 
      className="fixed top-4 right-4 z-50 flex items-center gap-1.5 p-1.5 rounded-full shadow-xl bg-slate-950/80 dark:bg-slate-900/95 backdrop-blur-md border border-white/10 text-white transition-all hover:scale-105"
    >
      <button
        id="btn-toggle-dark"
        onClick={toggleDarkMode}
        className="p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
        title="Cambiar Modo Oscuro / Claro"
      >
        {config.darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
      </button>

      <button
        id="btn-cycle-font"
        onClick={cycleFontSize}
        className="p-2 rounded-full hover:bg-white/10 transition-colors flex items-center gap-1 cursor-pointer"
        title="Aumentar tamaño de letra"
      >
        <Type className="w-4 h-4" />
        <span className="text-[10px] font-bold uppercase">
          {config.fontSize === "normal" ? "A" : config.fontSize === "large" ? "A+" : "A++"}
        </span>
      </button>

      <button
        id="btn-toggle-contrast"
        onClick={toggleHighContrast}
        className={`p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer ${config.highContrast ? "bg-purple-500/30 text-purple-300" : ""}`}
        title="Contraste Alto"
      >
        <Eye className="w-4 h-4" />
      </button>
    </div>
  );
}
