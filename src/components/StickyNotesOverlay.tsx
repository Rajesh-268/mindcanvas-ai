"use client";

import { memo } from "react";
import { useBoardStore } from "@/hooks/useBoardStore";
import { StickyNote } from "@/components/StickyNote";

export const StickyNotesOverlay = memo(function StickyNotesOverlay() {
  const notes = useBoardStore((state) => state.notes);
  const viewState = useBoardStore((state) => state.viewState);

  return (
    <div
      className="absolute top-0 left-0 w-full h-full pointer-events-none z-[45]"
      style={{
        transform: `translate(${viewState.scrollX}px, ${viewState.scrollY}px) scale(${viewState.zoom})`,
        transformOrigin: "0 0",
        contain: "strict", // Explicit rendering isolation bounds to prevent reflow
      }}
    >
      {notes?.map(note => <StickyNote key={note.id} note={note} />)}
    </div>
  );
});
