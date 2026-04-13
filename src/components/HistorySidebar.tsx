import React from 'react';
import { useStore } from '../store';
import { History, X, ChevronRight } from 'lucide-react';
import { cn } from './Sidebar';

export const HistorySidebar: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const { history, loadHistoryRecord } = useStore();

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div 
        className={cn(
          "fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-gray-500" />
            <h2 className="text-lg font-bold text-gray-800">出题历史</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {history.length === 0 ? (
            <div className="text-center text-gray-400 py-10">
              <History className="w-10 h-10 mx-auto mb-3 opacity-20" />
              <p className="text-sm">暂无历史记录</p>
            </div>
          ) : (
            history.map((record) => (
              <div 
                key={record.id}
                onClick={() => {
                  loadHistoryRecord(record);
                  onClose();
                }}
                className="bg-gray-50 border border-gray-100 p-4 rounded-xl cursor-pointer hover:bg-emerald-50 hover:border-emerald-200 transition-all group"
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-medium text-emerald-600 bg-emerald-100 px-2 py-1 rounded">
                    {record.grade}年级
                  </span>
                  <span className="text-xs text-gray-400">{record.date}</span>
                </div>
                <div className="text-sm font-medium text-gray-700 mb-1">
                  共 {record.count} 道题
                </div>
                <div className="text-xs text-gray-500 flex items-center justify-between">
                  <span>点击加载配置与题目</span>
                  <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-emerald-500 transform group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};
