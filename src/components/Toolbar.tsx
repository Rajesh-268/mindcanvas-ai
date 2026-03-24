"use client";

import { 
  MousePointer2, 
  Square, 
  Circle, 
  Type, 
  StickyNote as StickyNoteIcon, 
  Trash2, 
  Undo2, 
  Redo2, 
  Plus, 
  Minus, 
  Maximize, 
  FileText, 
  Network, 
  Image as ImageIcon,
  Share2,
  ArrowRight,
  Pen,
  Undo,
  Redo,
  ZoomIn,
  ZoomOut,
  Users
} from "lucide-react";
import { useRef } from "react";
import { useOthers } from "@liveblocks/react";
import { useBoardStore } from "@/hooks/useBoardStore";

const isDemoMode = !process.env.NEXT_PUBLIC_LIVEBLOCKS_PUBLIC_KEY || 
                   process.env.NEXT_PUBLIC_LIVEBLOCKS_PUBLIC_KEY.includes("placeholder");

function ToolbarContent({ others }: { others: readonly any[] }) {
  const userCount = others.length;
  
  const activeTool = useBoardStore((state) => state.activeTool);
  const setActiveTool = useBoardStore((state) => state.setActiveTool);
  const excalidrawAPI = useBoardStore((state) => state.excalidrawAPI);
  const addNote = useBoardStore((state) => state.addNote);
  const notes = useBoardStore((state) => state.notes);
  const setAILoading = useBoardStore((state) => state.setAILoading);
  const setAIResult = useBoardStore((state) => state.setAIResult);
  const undo = useBoardStore((state) => state.undo);
  const redo = useBoardStore((state) => state.redo);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const tools = [
    { icon: MousePointer2, id: "selection", label: "Select" },
    { icon: Square, id: "rectangle", label: "Rectangle" },
    { icon: Circle, id: "circle", label: "Circle" },
    { icon: ArrowRight, id: "arrow", label: "Arrow" },
    { icon: Type, id: "text", label: "Text" },
    { icon: Pen, id: "pencil", label: "Pencil" },
  ];

  const handleAction = (action: string) => {
    if (!excalidrawAPI) return;
    switch(action) {
      case "undo": undo(); break;
      case "redo": redo(); break;
      case "zoomIn": excalidrawAPI.updateScene({ appState: { zoom: { value: excalidrawAPI.getAppState().zoom.value + 0.1 } } }); break;
      case "zoomOut": excalidrawAPI.updateScene({ appState: { zoom: { value: excalidrawAPI.getAppState().zoom.value - 0.1 } } }); break;
      case "clear": excalidrawAPI.resetScene(); break;
      case "addNote":
        const appState = excalidrawAPI.getAppState();
        const x = -appState.scrollX + window.innerWidth / 2 / appState.zoom.value - 100;
        const y = -appState.scrollY + window.innerHeight / 2 / appState.zoom.value - 100;
        addNote({ id: Math.random().toString(36).substr(2, 9), x, y, content: "" });
        break;
    }
  };

  const handleAIAction = async (action: string) => {
    try {
      setAILoading(true);
      setAIResult(null);
      // Collect unstructured DOM structure
      const textData = notes.map(n => n.content).join("\n\n");
      
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, textData: textData || "No notes on canvas." })
      });
      const data = await res.json();
      
      if (data.success) {
        setAIResult(data.data.message);

        // Map generative nodes linearly to the canvas layout
        if (data.data.nodes && excalidrawAPI) {
          const appState = excalidrawAPI.getAppState();
          const baseX = -appState.scrollX + window.innerWidth / 2 / appState.zoom.value;
          const baseY = -appState.scrollY + window.innerHeight / 2 / appState.zoom.value - 150;
          
          data.data.nodes.forEach((node: any, i: number) => {
            const cols = 3; // Grid width
            const row = Math.floor(i / cols);
            const col = i % cols;
            
            const x = baseX + (col * 220) - (Math.min(cols, data.data.nodes.length) * 110);
            const y = baseY + (row * 220);
            
            setTimeout(() => {
              addNote({
                id: Math.random().toString(36).substr(2, 9),
                x,
                y,
                content: node.content,
                isAiGenerated: true,
              });
            }, i * 300);
          });
        }
      } else {
        setAIResult("Error: AI Engine failed to respond.");
      }
    } catch (e) {
      setAIResult("Error: Network mapping failure.");
    } finally {
      setAILoading(false);
    }
  };
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !excalidrawAPI) return;

    const reader = new FileReader();
    reader.onload = async () => {
      const dataURL = reader.result as string;
      const fileId = Math.random().toString(36).substr(2, 9);
      
      // Calculate center position
      const appState = excalidrawAPI.getAppState();
      const x = -appState.scrollX + window.innerWidth / 2 / appState.zoom.value - 150;
      const y = -appState.scrollY + window.innerHeight / 2 / appState.zoom.value - 150;

      // Add file to Excalidraw
      excalidrawAPI.addFiles([{
        id: fileId,
        dataURL,
        mimeType: file.type,
        created: Date.now(),
      }]);

      // Add image element to scene
      const imageElement = {
        type: "image",
        x,
        y,
        width: 300,
        height: 300,
        fileId,
        status: "pending",
      };

      excalidrawAPI.updateScene({
        elements: [...excalidrawAPI.getSceneElements(), imageElement],
      });
    };
    reader.readAsDataURL(file);
    // Reset input
    e.target.value = "";
  };

  return (
    <>
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleImageUpload} 
        accept="image/*" 
        className="hidden" 
      />
      <div className="fixed sm:absolute bottom-4 sm:bottom-auto sm:top-4 left-2 right-2 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 px-2 py-2 flex items-center space-x-1 z-50 overflow-x-auto hide-scrollbar touch-pan-x">
      {/* Undo / Redo */}
      <button onClick={() => handleAction("undo")} title="Undo" className="p-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all shrink-0">
        <Undo className="w-5 h-5" />
      </button>
      <button onClick={() => handleAction("redo")} title="Redo" className="p-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
        <Redo className="w-5 h-5" />
      </button>

      <div className="w-[1px] h-6 bg-slate-200 dark:bg-slate-800 mx-2" />

      {/* Main Tools */}
      {tools.map((tool) => {
        const Icon = tool.icon;
        const isActive = activeTool === tool.id;
        
        return (
          <button
            key={tool.id}
            title={tool.label}
            onClick={() => setActiveTool(tool.id)}
            className={`p-2.5 flex items-center justify-center rounded-xl transition-all ${
              isActive
                ? "bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400 shadow-sm"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200"
            }`}
          >
            <Icon className="w-5 h-5" />
          </button>
        );
      })}

      <div className="w-[1px] h-6 bg-slate-200 dark:bg-slate-800 mx-2" />

      {/* Zoom & Canvas Actions */}
      <button onClick={() => handleAction("addNote")} title="Add Sticky Note" className="p-2.5 text-slate-600 dark:text-slate-400 hover:bg-yellow-50 dark:hover:bg-yellow-900/20 hover:text-yellow-600 rounded-xl transition-all">
        <StickyNoteIcon className="w-5 h-5" />
      </button>
      <button onClick={() => handleAction("zoomOut")} title="Zoom Out" className="p-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
        <ZoomOut className="w-5 h-5" />
      </button>
      <button onClick={() => handleAction("zoomIn")} title="Zoom In" className="p-2.5 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all">
        <ZoomIn className="w-5 h-5" />
      </button>
      <button onClick={() => handleAction("clear")} title="Clear Board" className="p-2.5 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all">
        <Trash2 className="w-5 h-5" />
      </button>

      <div className="w-[1px] h-6 bg-slate-200 dark:bg-slate-800 mx-1" />

      {/* AI Processing Endpoints */}
      <button onClick={() => handleAIAction("summarize")} title="Summarize Ideas" className="p-2 text-purple-600 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-all">
        <FileText className="w-5 h-5" />
      </button>
      <button onClick={() => handleAIAction("organize")} title="Organize Mindmap" className="p-2 text-purple-600 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-all">
        <Network className="w-5 h-5" />
      </button>
      <button onClick={() => fileInputRef.current?.click()} title="Upload Image" className="p-2 text-purple-600 hover:bg-purple-50 hover:text-purple-700 rounded-xl transition-all">
        <ImageIcon className="w-5 h-5" />
      </button>

      <div className="w-[1px] h-6 bg-slate-200 dark:bg-slate-800 mx-1" />

      {/* Share Action */}
      <button 
        onClick={() => {
          navigator.clipboard.writeText(window.location.href);
          alert("Board URL copied to clipboard! 🚀");
        }} 
        title="Share Board" 
        className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl transition-all flex items-center space-x-2"
      >
        <Share2 className="w-5 h-5" />
        <span className="text-[10px] font-bold hidden md:inline uppercase tracking-tight">Share</span>
      </button>

      {/* Active Users Indicator */}
      <div className="w-[1px] h-6 bg-slate-200 dark:bg-slate-800 mx-1" />
      <div className="flex items-center space-x-2 px-2 py-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-xl border border-green-200 dark:border-green-800/50" title={isDemoMode ? "Local Mode" : `${userCount} other users here`}>
        <div className="relative flex h-3 w-3">
          {!isDemoMode && userCount > 0 && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>}
          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
        </div>
        <Users className="w-4 h-4" />
        <span className="text-sm font-semibold">{isDemoMode ? "Local" : userCount + 1}</span>
      </div>
    </div>
   </>
  );
}

export default function Toolbar() {
  if (isDemoMode) {
    return <ToolbarContent others={[]} />;
  }
  return <ToolbarWithLiveblocks />;
}

function ToolbarWithLiveblocks() {
  const others = useOthers();
  return <ToolbarContent others={others} />;
}
