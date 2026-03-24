"use client";

import { ReactNode, useEffect, useState } from "react";
import { LiveblocksProvider, RoomProvider, ClientSideSuspense } from "@liveblocks/react";
import { client } from "../../liveblocks.config";

export function Room({ roomId, children }: { roomId: string, children: ReactNode }) {
  const isDemoMode = !process.env.NEXT_PUBLIC_LIVEBLOCKS_PUBLIC_KEY || 
                    process.env.NEXT_PUBLIC_LIVEBLOCKS_PUBLIC_KEY.includes("placeholder");

  const colors = ["#ef4444", "#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899", "#14b8a6"];
  
  // Choose random color for Liveblocks Presence
  const initialPresence = { 
    cursor: null, 
    color: colors[typeof window !== 'undefined' ? Math.floor(Math.random() * colors.length) : 0] 
  };

  // Simulated Collaborator for Demo Mode
  const [simulatedCursor, setSimulatedCursor] = useState<{ x: number, y: number } | null>(null);
  
  useEffect(() => {
    if (!isDemoMode) return;

    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        setSimulatedCursor({
          x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
          y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
        });
      } else {
        setSimulatedCursor(null);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [isDemoMode]);

  if (isDemoMode) {
    return (
      <div className="relative w-full h-full">
        {/* Demo Mode Banner */}
        <div className="fixed top-0 left-0 right-0 bg-amber-500 text-white text-[10px] font-bold uppercase tracking-widest py-1 px-4 z-[100] text-center shadow-lg border-b border-amber-600/20 backdrop-blur-sm bg-opacity-90">
          Demo Mode Active • Local Only • <a href="https://liveblocks.io/dashboard" target="_blank" className="underline hover:text-amber-100 transition-colors">Add Liveblocks API Key to enable Collaboration</a>
        </div>

        {/* Simulated Collaborator Cursor */}
        {simulatedCursor && (
          <div
            className="absolute z-50 pointer-events-none transition-all duration-1000 ease-in-out flex flex-col items-center"
            style={{ transform: `translate(${simulatedCursor.x}px, ${simulatedCursor.y}px)` }}
          >
            <svg width="24" height="36" viewBox="0 0 24 36" fill="none" className="drop-shadow-md">
              <path d="M5.65376 21.1573L2.24765 24.5634C1.52981 25.2813 0.395786 24.7735 0.395786 23.7584V2.00004C0.395786 0.984928 1.52981 0.47701 2.24765 1.19485L22.6186 21.5658C23.3364 22.2836 22.8285 23.4177 21.8134 23.4177H13.6288L10.3551 32.2575L5.65376 21.1573Z" fill="#8B5CF6"/>
            </svg>
            <div className="bg-slate-800 text-white text-[10px] px-1.5 py-0.5 mt-1 rounded-md opacity-80 backdrop-blur-sm shadow-sm ml-4 border border-slate-700 whitespace-nowrap">
              Simulated Guest
            </div>
          </div>
        )}

        {children}
      </div>
    );
  }

  return (
    <LiveblocksProvider publicApiKey={process.env.NEXT_PUBLIC_LIVEBLOCKS_PUBLIC_KEY as string}>
      <RoomProvider id={roomId} initialPresence={initialPresence}>
        <ClientSideSuspense fallback={
          <div className="flex flex-col h-screen w-screen bg-[#f8f9fa] relative overflow-hidden">
            {/* Sidebar Skeleton */}
            <div className="absolute top-4 left-4 w-12 h-48 bg-slate-200 animate-pulse rounded-2xl shadow-sm border border-slate-100" />
            {/* Toolbar Skeleton */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-96 h-14 bg-slate-200 animate-pulse rounded-2xl shadow-sm border border-slate-100" />
            {/* Profile Skeleton */}
            <div className="absolute top-4 right-4 flex space-x-3">
              <div className="w-32 h-10 bg-slate-200 animate-pulse rounded-xl" />
              <div className="w-10 h-10 bg-slate-200 animate-pulse rounded-full" />
            </div>
            {/* Center Loading Spinner */}
            <div className="m-auto flex flex-col items-center justify-center space-y-4">
              <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
              <p className="text-slate-400 font-medium tracking-wide animate-pulse">Connecting to Liveblocks Workspace...</p>
            </div>
          </div>
        }>
          {children}
        </ClientSideSuspense>
      </RoomProvider>
    </LiveblocksProvider>
  );
}
