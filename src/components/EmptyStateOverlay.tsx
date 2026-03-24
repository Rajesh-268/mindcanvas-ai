"use client";

import { useBoardStore } from "@/hooks/useBoardStore";
import { Sparkles, MousePointer2 } from "lucide-react";

export function EmptyStateOverlay() {
  const elementsCount = useBoardStore((state) => state.elements.length);
  const notesCount = useBoardStore((state) => state.notes.length);
  const addNote = useBoardStore((state) => state.addNote);

  // Instantly unmount if data arrays exist
  if (elementsCount > 0 || notesCount > 0) return null;

  const handleGetStarted = () => {
    // Add a welcoming note to get them moving
    addNote({
      id: "welcome-note",
      x: window.innerWidth / 2 - 100,
      y: window.innerHeight / 2 - 100,
      content: "Welcome to MindCanvas AI! 🎨\n\nDouble click to edit, or drag me around. Use the AI tools (magic wand) to expand your ideas!"
    });
  };

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center z-20 bg-slate-50/10 dark:bg-slate-900/10 backdrop-blur-[2px]">
      <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl p-8 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/50 dark:border-slate-800/50 flex flex-col items-center text-center animate-in zoom-in-95 fade-in duration-700 max-w-md mx-4">
        <div className="w-20 h-20 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-3xl flex items-center justify-center mb-6 shadow-lg rotate-3">
          <Sparkles className="w-10 h-10 text-white" />
        </div>
        <h3 className="text-3xl font-black text-slate-900 dark:text-white mb-3 tracking-tight">Your Canvas awaits</h3>
        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-8 font-medium">
          MindCanvas AI is the infinite space for your next big idea. Sketch architectural flows, brainstorm with AI, and collaborate in real-time.
        </p>
        
        <button 
          onClick={handleGetStarted}
          className="group relative pointer-events-auto flex items-center space-x-3 bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold transition-all hover:scale-105 active:scale-95 shadow-xl hover:shadow-slate-900/20"
        >
          <MousePointer2 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
          <span>Get Started</span>
          <div className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
          </div>
        </button>
      </div>
    </div>
  );
}
