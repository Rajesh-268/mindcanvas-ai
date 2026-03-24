import { create } from "zustand";
import { liveblocks } from "@liveblocks/zustand";
import { persist } from "zustand/middleware";
import { client } from "../../liveblocks.config";

export interface Note {
  id: string;
  x: number;
  y: number;
  content: string;
  isAiGenerated?: boolean;
}

export interface BoardState {
  elements: any[];
  notes: Note[];
  viewState: { scrollX: number; scrollY: number; zoom: number };
  history: any[][];
  historyIndex: number;
  excalidrawAPI: any | null;
  activeTool: string;
  theme: "light" | "dark";
  aiLoading: boolean;
  aiResult: string | null;
  settingsOpen: boolean;
  setSettingsOpen: (open: boolean) => void;
  setTheme: (theme: "light" | "dark") => void;
  setViewState: (viewState: { scrollX: number; scrollY: number; zoom: number }) => void;
  setAILoading: (loading: boolean) => void;
  setAIResult: (result: string | null) => void;
  setExcalidrawAPI: (api: any) => void;
  setActiveTool: (tool: string) => void;
  setElements: (elements: any[]) => void;
  addNote: (note: Note) => void;
  updateNote: (id: string, updates: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  clearBoard: () => void;
  undo: () => void;
  redo: () => void;
}

const isDemoMode = !process.env.NEXT_PUBLIC_LIVEBLOCKS_PUBLIC_KEY || 
                  process.env.NEXT_PUBLIC_LIVEBLOCKS_PUBLIC_KEY.includes("placeholder");

const storeConfig = (set: any): BoardState => ({
  elements: [] as any[],
  notes: [] as Note[],
  viewState: { scrollX: 0, scrollY: 0, zoom: 1 },
  history: [[]] as any[][],
  historyIndex: 0,
  excalidrawAPI: null,
  activeTool: "selection",
  theme: "light" as const,
  aiLoading: false,
  aiResult: null,
  settingsOpen: false,

  setTheme: (theme: any) => {
    set({ theme });
    if (typeof document !== 'undefined') {
      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  },
  setViewState: (viewState: any) => set({ viewState }),
  setAILoading: (loading: boolean) => set({ aiLoading: loading }),
  setAIResult: (result: string | null) => set({ aiResult: result }),
  setSettingsOpen: (open: boolean) => set({ settingsOpen: open }),
  setExcalidrawAPI: (api: any) => set({ excalidrawAPI: api }),
  
  setActiveTool: (tool: string) => {
    set((state: any) => {
      if (state.excalidrawAPI) {
        // Map UI tool IDs to Excalidraw tool types
        const typeMapping: Record<string, string> = {
          pencil: "freedraw",
          circle: "ellipse",
        };
        const excalidrawTool = typeMapping[tool] || tool;
        state.excalidrawAPI.setActiveTool({ type: excalidrawTool });
      }
      return { activeTool: tool };
    });
  },
  
  setElements: (newElements: any[]) => {
    set((state: any) => {
      if (state.elements === newElements) return state;

      const newHistory = state.history.slice(0, state.historyIndex + 1);
      newHistory.push(newElements);
      
      if (newHistory.length > 50) {
        newHistory.shift();
      }

      return {
        elements: newElements,
        history: newHistory,
        historyIndex: newHistory.length - 1,
      };
    });
  },
  
  addNote: (note: Note) => set((state: any) => ({ notes: [...(state.notes || []), note] })),
  
  updateNote: (id: string, updates: Partial<Note>) => set((state: any) => ({
    notes: (state.notes || []).map((n: any) => n.id === id ? { ...n, ...updates } : n)
  })),

  deleteNote: (id: string) => set((state: any) => ({
    notes: (state.notes || []).filter((n: any) => n.id !== id)
  })),
  
  clearBoard: () => set({ 
    elements: [], 
    notes: [],
    history: [[]], 
    historyIndex: 0 
  }),
  
  undo: () => set((state: any) => {
    if (state.historyIndex > 0) {
      const newIndex = state.historyIndex - 1;
      const newElements = state.history[newIndex];
      if (state.excalidrawAPI) {
        state.excalidrawAPI.updateScene({ elements: newElements });
      }
      return {
        elements: newElements,
        historyIndex: newIndex,
      };
    }
    return state;
  }),
  
  redo: () => set((state: any) => {
    if (state.historyIndex < state.history.length - 1) {
      const newIndex = state.historyIndex + 1;
      const newElements = state.history[newIndex];
      if (state.excalidrawAPI) {
        state.excalidrawAPI.updateScene({ elements: newElements });
      }
      return {
        elements: newElements,
        historyIndex: newIndex,
      };
    }
    return state;
  }),
});

export const useBoardStore = create<BoardState>()(
  (isDemoMode 
    ? persist(storeConfig, { name: "mindcanvas-board-storage" })
    : liveblocks(storeConfig, {
        client,
        storageMapping: { elements: true, notes: true },
      })) as any
);
