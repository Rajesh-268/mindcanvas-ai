"use client";

import { AlertTriangle, RefreshCcw } from "lucide-react";

export default function ErrorBoundary({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="flex flex-col h-screen w-screen items-center justify-center bg-slate-50 overflow-hidden">
      <div className="bg-white p-8 rounded-3xl shadow-2xl border border-red-100 max-w-md w-full text-center flex flex-col items-center animate-in zoom-in-95 duration-300">
        <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mb-6">
          <AlertTriangle className="w-8 h-8 text-red-500" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Something went wrong!</h2>
        <p className="text-slate-500 mb-8 text-sm leading-relaxed">
          MindCanvas encountered an unexpected critical error while attempting to render the visual DOM.
        </p>
        <div className="bg-slate-100 p-4 rounded-xl text-xs text-slate-600 font-mono text-left w-full mb-8 overflow-auto max-h-32 shadow-inner border border-slate-200">
          {error.message || "Unknown rendering exception."}
        </div>
        <button
          onClick={() => reset()}
          className="bg-red-500 hover:bg-red-600 active:bg-red-700 text-white font-semibold py-3 px-8 rounded-full shadow-lg shadow-red-500/30 transition-all flex items-center space-x-2"
        >
          <RefreshCcw className="w-4 h-4" />
          <span>Reload Board Canvas</span>
        </button>
      </div>
    </div>
  );
}
