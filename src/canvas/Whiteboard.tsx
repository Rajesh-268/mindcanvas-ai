"use client";

import { useEffect, useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import { useBoardStore } from "@/hooks/useBoardStore";
import { useMyPresence, useOthers } from "@liveblocks/react";
import { StickyNotesOverlay } from "@/components/StickyNotesOverlay";

// Excalidraw must be dynamically imported with SSR disabled
const Excalidraw = dynamic(
  () => import("@excalidraw/excalidraw").then((mod) => mod.Excalidraw),
  { ssr: false }
);

const isDemoMode = !process.env.NEXT_PUBLIC_LIVEBLOCKS_PUBLIC_KEY || 
                   process.env.NEXT_PUBLIC_LIVEBLOCKS_PUBLIC_KEY.includes("placeholder");

function WhiteboardContent({ 
  boardId, 
  myPresence, 
  updateMyPresence, 
  others 
}: { 
  boardId: string, 
  myPresence: any, 
  updateMyPresence: (presence: any) => void, 
  others: readonly any[] 
}) {
  // Read once during mount to avoid subscribing to global arrays
  const initialElements = useRef(useBoardStore.getState().elements).current;
  
  const setElements = useBoardStore((state) => state.setElements);
  const setExcalidrawAPI = useBoardStore((state) => state.setExcalidrawAPI);
  const excalidrawAPI = useBoardStore((state) => state.excalidrawAPI);
  const setViewState = useBoardStore((state) => state.setViewState);
  const theme = useBoardStore((state) => state.theme);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!excalidrawAPI) return;
      
      if (e.ctrlKey || e.metaKey) {
        if (e.key.toLowerCase() === 'z') {
          if (e.shiftKey) {
            excalidrawAPI.history.redo();
          } else {
            excalidrawAPI.history.undo();
          }
        }
        if (e.key.toLowerCase() === 'y') {
          excalidrawAPI.history.redo();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [excalidrawAPI]);

  const handlePointerMove = (e: React.PointerEvent) => {
    updateMyPresence({ cursor: { x: e.clientX, y: e.clientY } });
  };

  const handlePointerLeave = () => {
    updateMyPresence({ cursor: null });
  };

  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  const handleChange = useCallback((excalidrawElements: any, appState: any) => {
    setViewState({
      scrollX: appState.scrollX,
      scrollY: appState.scrollY,
      zoom: appState.zoom.value,
    });
    
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setElements(excalidrawElements);
    }, 200);
  }, [setViewState, setElements]);

  return (
    <div 
      className="absolute inset-0 w-screen h-screen overflow-hidden flex flex-col"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Liveblocks Multiplayer Cursor Overlay - Skip in Demo Mode */}
      {!isDemoMode && others.map(({ connectionId, presence }) => {
        const cursor = presence?.cursor as { x: number; y: number } | null;
        const color = presence?.color as string | undefined;

        if (!cursor) return null;
        return (
          <div
            key={connectionId}
            className="absolute z-50 pointer-events-none transition-transform duration-100 ease-linear flex flex-col items-center"
            style={{ transform: `translate(${cursor.x}px, ${cursor.y}px)` }}
          >
            <svg width="24" height="36" viewBox="0 0 24 36" fill="none" className="drop-shadow-md">
              <path d="M5.65376 21.1573L2.24765 24.5634C1.52981 25.2813 0.395786 24.7735 0.395786 23.7584V2.00004C0.395786 0.984928 1.52981 0.47701 2.24765 1.19485L22.6186 21.5658C23.3364 22.2836 22.8285 23.4177 21.8134 23.4177H13.6288L10.3551 32.2575L5.65376 21.1573Z" fill={color || "#000"}/>
            </svg>
            <div className="bg-slate-800 text-white text-xs px-2 py-0.5 mt-1 rounded-md opacity-80 backdrop-blur-sm shadow-sm ml-4">
              Collaborator
            </div>
          </div>
        );
      })}

      <StickyNotesOverlay />

      <div className="w-full h-full absolute inset-0 z-10 flex-1" style={{ height: "100vh", width: "100vw" }}>
        <Excalidraw 
          theme={theme}
          excalidrawAPI={(api) => setExcalidrawAPI(api)}
          initialData={{ elements: initialElements }} 
          onChange={handleChange}
          UIOptions={{
            canvasActions: {
              changeViewBackgroundColor: true,
              clearCanvas: true,
              loadScene: false,
              export: false,
              saveAsImage: false,
              saveToActiveFile: false,
              toggleTheme: true,
            }
          }}
        />
      </div>
    </div>
  );
}

export default function Whiteboard({ boardId }: { boardId: string }) {
  if (isDemoMode) {
    return (
      <WhiteboardContent 
        boardId={boardId} 
        myPresence={{}} 
        updateMyPresence={() => {}} 
        others={[]} 
      />
    );
  }
  return <WhiteboardWithLiveblocks boardId={boardId} />;
}

function WhiteboardWithLiveblocks({ boardId }: { boardId: string }) {
  const [myPresence, updateMyPresence] = useMyPresence();
  const others = useOthers();
  
  return (
    <WhiteboardContent 
      boardId={boardId} 
      myPresence={myPresence} 
      updateMyPresence={updateMyPresence} 
      others={others} 
    />
  );
}
