"use client";

import { Layers, Settings, Share2, Menu, Download, FileJson, Sun, Moon } from "lucide-react";
import { useBoardStore } from "@/hooks/useBoardStore";

export default function Sidebar() {
  const excalidrawAPI = useBoardStore((state) => state.excalidrawAPI);

  const handleExportPNG = async () => {
    if (!excalidrawAPI) return;
    const elements = excalidrawAPI.getSceneElements();
    if (!elements || elements.length === 0) return;
    
    // Dynamically import to avoid SSR "window is not defined" error
    const { exportToBlob } = await import("@excalidraw/excalidraw");

    // Using Excalidraw's robust canvas rendering engine
    const blob = await exportToBlob({
      elements,
      mimeType: "image/png",
      appState: excalidrawAPI.getAppState(),
      files: excalidrawAPI.getFiles(),
    });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mindcanvas-board.png";
    a.click();
  };

  const handleExportJSON = () => {
    if (!excalidrawAPI) return;
    const elements = excalidrawAPI.getSceneElements();
    if (!elements || elements.length === 0) return;

    const json = JSON.stringify(elements, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mindcanvas-board.json";
    a.click();
  };

  const theme = useBoardStore((state) => state.theme);
  const setTheme = useBoardStore((state) => state.setTheme);
  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  return (
    <div className="absolute top-4 left-4 flex flex-col space-y-4 z-50">
      {/* Top Left Menu */}
      <div className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-1.5 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 flex flex-col items-center space-y-1">
        <button className="p-2.5 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all" title="Menu">
          <Menu className="w-5 h-5" />
        </button>
        <button onClick={toggleTheme} className="p-2.5 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all" title="Toggle Theme">
          {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
        </button>
      </div>

      {/* Main Sidebar Tool Pane */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 flex flex-col p-1.5 space-y-1 w-12 items-center">
        <button className="p-2.5 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all" title="Layers">
          <Layers className="w-5 h-5" />
        </button>
        <button 
          onClick={() => useBoardStore.getState().setSettingsOpen(true)} 
          className="p-2.5 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all" 
          title="Settings"
        >
          <Settings className="w-5 h-5" />
        </button>
        <div className="w-6 h-[1px] bg-slate-200 dark:bg-slate-800 my-1" />
        <button className="p-2.5 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl transition-all" title="Share with Team">
          <Share2 className="w-5 h-5" />
        </button>
        <button onClick={handleExportPNG} className="p-2.5 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all" title="Export as PNG">
          <Download className="w-5 h-5" />
        </button>
        <button onClick={handleExportJSON} className="p-2.5 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all" title="Export as JSON">
          <FileJson className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
