import { useState } from "react";
import { useBoardStore, Note } from "@/hooks/useBoardStore";
import { Trash2, GripHorizontal } from "lucide-react";

export function StickyNote({ note }: { note: Note }) {
  const updateNote = useBoardStore((state) => state.updateNote);
  const deleteNote = useBoardStore((state) => state.deleteNote);

  // Use local state for dragging to prevent heavy re-renders
  const [pos, setPos] = useState({ x: note.x, y: note.y });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    // Excalidraw captures events. We must stop propagation to avoid drawing while dragging a note.
    const startX = e.clientX;
    const startY = e.clientY;
    const startPosX = pos.x;
    const startPosY = pos.y;

    const handlePointerMove = (moveEv: PointerEvent) => {
      // We calculate delta unscaled to match raw ClientX translations
      const newX = startPosX + (moveEv.clientX - startX);
      const newY = startPosY + (moveEv.clientY - startY);
      setPos({ x: newX, y: newY });
    };

    const handlePointerUp = (upEv: PointerEvent) => {
      const finalX = startPosX + (upEv.clientX - startX);
      const finalY = startPosY + (upEv.clientY - startY);
      
      // Update global store on drag release for synchronization
      updateNote(note.id, { x: finalX, y: finalY });
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
  };

  return (
    <div
      className={`absolute pointer-events-auto shadow-xl flex flex-col rounded-md transition-all ${
        note.isAiGenerated
          ? "bg-purple-50 dark:bg-purple-950/40 border-2 border-purple-400 dark:border-purple-600 shadow-[0_0_25px_theme(colors.purple.300)] dark:shadow-[0_0_25px_theme(colors.purple.900/50)] animate-in zoom-in-50 spin-in-3 duration-500"
          : "bg-yellow-100 dark:bg-yellow-900/20 border border-yellow-300 dark:border-yellow-700/50"
      }`}
      style={{
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        width: 200,
        height: 200,
      }}
    >
      {/* Drag Handle & Controls */}
      <div 
        className={`h-8 flex items-center justify-between px-2 cursor-grab active:cursor-grabbing border-b ${
          note.isAiGenerated 
            ? "bg-purple-200/50 dark:bg-purple-900/50 border-purple-300 dark:border-purple-800" 
            : "bg-yellow-200/50 dark:bg-yellow-900/30 border-yellow-300/50 dark:border-yellow-800/50"
        }`}
        onPointerDown={handlePointerDown}
      >
        <GripHorizontal className={`w-4 h-4 opacity-70 ${note.isAiGenerated ? "text-purple-600" : "text-yellow-600"}`} />
        <button 
          onClick={(e) => { e.stopPropagation(); deleteNote(note.id); }}
          className={`p-1 rounded-md transition-colors ${
            note.isAiGenerated 
              ? "text-purple-700 dark:text-purple-300 hover:text-red-500 hover:bg-purple-200 dark:hover:bg-purple-900" 
              : "text-yellow-700 dark:text-yellow-300 hover:text-red-500 hover:bg-yellow-200 dark:hover:bg-yellow-900"
          }`}
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
      
      {/* Editor Content Area */}
      <textarea
        className={`flex-1 w-full bg-transparent p-3 resize-none outline-none font-medium text-slate-800 dark:text-slate-200 ${
          note.isAiGenerated ? "placeholder-purple-400 dark:placeholder-purple-600" : "placeholder-yellow-600/50 dark:placeholder-yellow-500/30"
        }`}
        placeholder={note.isAiGenerated ? "AI Generated..." : "Type something..."}
        value={note.content}
        onChange={(e) => updateNote(note.id, { content: e.target.value })}
        onPointerDown={(e) => e.stopPropagation()} // Let user click without triggering board
      />
    </div>
  );
}
