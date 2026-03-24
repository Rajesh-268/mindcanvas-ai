"use client";

import { useBoardStore } from "@/hooks/useBoardStore";
import { X, Sparkles, Loader2, Bot } from "lucide-react";

export function AIModal() {
  const loading = useBoardStore((state) => state.aiLoading);
  const result = useBoardStore((state) => state.aiResult);
  const setAIResult = useBoardStore((state) => state.setAIResult);

  if (!loading && !result) return null;

  return (
    <div className="absolute right-4 top-24 w-80 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-purple-200 dark:border-purple-900/50 z-[60] overflow-hidden flex flex-col font-sans transition-all duration-300 animate-in slide-in-from-right-8 opacity-100">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-3 flex items-center justify-between text-white shadow-sm">
        <div className="flex items-center space-x-2">
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5 text-purple-200" />}
          <span className="font-semibold text-sm tracking-wide">MindCanvas Intelligence</span>
        </div>
        {!loading && (
          <button onClick={() => setAIResult(null)} className="p-1 hover:bg-white/20 rounded-md transition-colors">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Body */}
      <div className="p-5 flex-1 overflow-y-auto max-h-[60vh] text-slate-700 dark:text-slate-300 text-sm leading-relaxed">
        {loading ? (
          <div className="flex flex-col items-center justify-center space-y-4 py-8 text-purple-600">
            <div className="relative">
              <div className="w-12 h-12 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
              <Bot className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 text-purple-800" />
            </div>
            <p className="font-medium animate-pulse">Analyzing Canvas Context...</p>
          </div>
        ) : (
          <div className="whitespace-pre-wrap prose prose-sm prose-purple">
            {result}
          </div>
        )}
      </div>

      {/* Footer Branding */}
      <div className="bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 px-4 py-2 text-xs font-medium text-slate-400 dark:text-slate-500 flex items-center space-x-1">
        <span>Powered by Next.js AI Integration</span>
      </div>
      
    </div>
  );
}
