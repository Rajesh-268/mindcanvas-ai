import Toolbar from "@/components/Toolbar";
import Sidebar from "@/components/Sidebar";
import Whiteboard from "@/canvas/Whiteboard";
import { Room } from "@/components/Room";
import { AIModal } from "@/components/AIModal";
import { EmptyStateOverlay } from "@/components/EmptyStateOverlay";
import { SettingsModal } from "@/components/SettingsModal";

export default async function BoardPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  return (
    <Room roomId={id}>
      <main className="relative w-full h-screen overflow-hidden bg-[#f8f9fa]">
        {/* Interactive Canvas Layer */}
        <Whiteboard boardId={id} />
        
        {/* UI Overlays */}
        <EmptyStateOverlay />
        <Sidebar />
        <Toolbar />
        <AIModal />
        <SettingsModal boardId={id} />
        
        {/* User profile / Board title top right */}
        <div className="absolute top-4 right-4 flex items-center space-x-3 z-50 pointer-events-none">
          <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-xl shadow-xl border border-slate-200 font-medium text-slate-700 pointer-events-auto">
            Board: {id}
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 shadow-md border-2 border-white cursor-pointer hover:scale-105 transition-transform pointer-events-auto" />
        </div>
      </main>
    </Room>
  );
}
