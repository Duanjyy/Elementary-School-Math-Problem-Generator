import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { PreviewArea } from './components/PreviewArea';
import { HistorySidebar } from './components/HistorySidebar';
import { History } from 'lucide-react';

function App() {
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50 font-sans overflow-hidden">
      <Sidebar />
      <PreviewArea />
      
      {/* Floating History Button */}
      <button 
        onClick={() => setIsHistoryOpen(true)}
        className="fixed right-6 bottom-6 w-14 h-14 bg-white text-gray-700 border border-gray-200 shadow-xl rounded-full flex items-center justify-center hover:bg-emerald-50 hover:text-emerald-600 hover:border-emerald-200 transition-all z-20 group"
        title="历史记录"
      >
        <History className="w-6 h-6 group-hover:scale-110 transition-transform" />
      </button>

      <HistorySidebar isOpen={isHistoryOpen} onClose={() => setIsHistoryOpen(false)} />
    </div>
  );
}

export default App;
