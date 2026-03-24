"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

export default function Home() {
  const [newBoardId, setNewBoardId] = useState("");

  useEffect(() => {
    setNewBoardId(Math.random().toString(36).substring(7));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-8 text-center font-sans">
      <div className="absolute top-0 w-full h-96 bg-gradient-to-b from-blue-100 to-transparent opacity-50 pointer-events-none" />
      
      <div className="z-10 max-w-2xl space-y-8 flex flex-col items-center">
        <div className="inline-flex items-center space-x-2 bg-blue-100/50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium border border-blue-200">
          <Sparkles className="w-4 h-4" />
          <span>Introducing MindCanvas AI</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 drop-shadow-sm">
          Think, draw, and <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            collaborate.
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-600 max-w-xl mx-auto leading-relaxed">
          The infinite canvas for modern teams. Build wireframes, architecture diagrams, and brainstorm with the power of AI.
        </p>

        <div className="pt-4 flex items-center space-x-4">
          <Link
            href={`/board/${newBoardId}`}
            className="group inline-flex items-center space-x-2 bg-slate-900 text-white px-8 py-4 rounded-xl font-medium hover:bg-slate-800 transition-all hover:scale-105 active:scale-95 shadow-xl hover:shadow-2xl"
          >
            <span>Create Board</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <button className="px-8 py-4 rounded-xl font-medium bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 transition-all active:scale-95 shadow-sm">
            Live Demo
          </button>
        </div>
      </div>
      
      {/* Decorative abstract elements */}
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-1/3 right-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-1/4 left-1/2 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
    </div>
  );
}
