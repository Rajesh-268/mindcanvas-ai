"use client";

import { useState } from "react";
import { useBoardStore } from "@/hooks/useBoardStore";
import { X, Moon, Sun, Trash2, Monitor, Globe, ShieldCheck, Zap } from "lucide-react";

export function SettingsModal({ boardId }: { boardId: string }) {
  const isOpen = useBoardStore((state) => state.settingsOpen);
  const setOpen = useBoardStore((state) => state.setSettingsOpen);
  const theme = useBoardStore((state) => state.theme);
  const setTheme = useBoardStore((state) => state.setTheme);
  const clearBoard = useBoardStore((state) => state.clearBoard);
  
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  if (!isOpen) return null;

  const handleClearBoard = () => {
    clearBoard();
    setOpen(false);
    setShowClearConfirm(false);
  };

  const isDemoMode = !process.env.NEXT_PUBLIC_LIVEBLOCKS_PUBLIC_KEY || 
                    process.env.NEXT_PUBLIC_LIVEBLOCKS_PUBLIC_KEY.includes("placeholder");

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md animate-in fade-in duration-300">
      <div 
        className="bg-white dark:bg-slate-900 w-full max-w-md rounded-[2rem] shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <h2 className="text-xl font-black text-slate-800 dark:text-white flex items-center space-x-2">
            <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-xl">
              <Monitor className="w-5 h-5 text-slate-600 dark:text-slate-400" />
            </div>
            <span>Board Settings</span>
          </h2>
          <button 
            onClick={() => setOpen(false)}
            className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Theme Section */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Appearance</h3>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => setTheme("light")}
                className={`flex items-center justify-center space-x-2 p-3 rounded-2xl border-2 transition-all ${
                  theme === "light" 
                    ? "border-blue-500 bg-blue-50 text-blue-700 font-bold" 
                    : "border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700 text-slate-500"
                }`}
              >
                <Sun className="w-4 h-4" />
                <span className="text-sm">Light</span>
              </button>
              <button 
                onClick={() => setTheme("dark")}
                className={`flex items-center justify-center space-x-2 p-3 rounded-2xl border-2 transition-all ${
                  theme === "dark" 
                    ? "border-blue-500 bg-blue-900/30 text-blue-400 font-bold" 
                    : "border-slate-100 dark:border-slate-800 hover:border-slate-200 dark:hover:border-slate-700 text-slate-500"
                }`}
              >
                <Moon className="w-4 h-4" />
                <span className="text-sm">Dark</span>
              </button>
            </div>
          </div>

          {/* Board Info */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">Connection</h3>
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 space-y-3 border border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center space-x-2 text-slate-500 dark:text-slate-400">
                  <Globe className="w-4 h-4" />
                  <span>Status</span>
                </div>
                <div className={`flex items-center space-x-1.5 font-bold ${isDemoMode ? "text-amber-500" : "text-green-500"}`}>
                  {isDemoMode ? <Zap className="w-3 h-3 fill-current" /> : <ShieldCheck className="w-3 h-3 text-green-500" />}
                  <span>{isDemoMode ? "Local Demo" : "Live Collaboration"}</span>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500 dark:text-slate-400">Board ID</span>
                <span className="font-mono text-xs bg-white dark:bg-slate-900 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100">
                  {boardId}
                </span>
              </div>
            </div>
          </div>

          {/* Destructive Actions */}
          <div className="pt-2">
            {!showClearConfirm ? (
              <button 
                onClick={() => setShowClearConfirm(true)}
                className="w-full flex items-center justify-center space-x-2 p-4 rounded-2xl bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 transition-all font-bold group"
              >
                <Trash2 className="w-5 h-5 group-hover:shake" />
                <span>Clear Entire Board</span>
              </button>
            ) : (
              <div className="bg-red-50 dark:bg-red-950/30 p-4 rounded-2xl border-2 border-red-200 dark:border-red-900/50 animate-in zoom-in-95 duration-200">
                <p className="text-sm font-bold text-red-700 dark:text-red-300 mb-3 text-center">Are you absolutely sure?</p>
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => setShowClearConfirm(false)}
                    className="p-2 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handleClearBoard}
                    className="p-2 bg-red-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-red-600/20"
                  >
                    Yes, Clear All
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800/50 text-center">
          <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium tracking-tight">
            MindCanvas AI v1.0.0 • Production Ready
          </p>
        </div>
      </div>
    </div>
  );
}
