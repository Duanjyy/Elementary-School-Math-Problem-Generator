import React, { useEffect } from 'react';
import { useStore } from '../store';
import { Grade, Difficulty, Layout, AnswerMode } from '../types';
import { GRADE_TOPICS } from '../utils/topics';
import { generateMathProblems } from '../utils/generator';
import { Settings, RefreshCw, Save, History, Printer, Download, Image as ImageIcon } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const Sidebar: React.FC = () => {
  const { config, setConfig, setProblems, addHistoryRecord } = useStore();

  const handleGradeChange = (grade: Grade) => {
    // When grade changes, auto-select all topics of that grade by default
    const newTopics = GRADE_TOPICS[grade].map((t) => t.id);
    setConfig({ grade, topics: newTopics });
  };

  const handleTopicToggle = (topicId: string) => {
    const current = config.topics;
    if (current.includes(topicId)) {
      setConfig({ topics: current.filter((t) => t !== topicId) });
    } else {
      setConfig({ topics: [...current, topicId] });
    }
  };

  const handleGenerate = () => {
    if (config.topics.length === 0) {
      alert('请至少选择一个题型！');
      return;
    }
    const newProblems = generateMathProblems(config);
    setProblems(newProblems);
    addHistoryRecord({
      id: crypto.randomUUID(),
      date: new Date().toISOString().split('T')[0],
      grade: config.grade,
      count: config.count,
      config: { ...config },
      problems: newProblems,
    });
  };

  // Generate initial problems on load if none exist
  useEffect(() => {
    const { problems, config } = useStore.getState();
    if (problems.length === 0 && config.topics.length > 0) {
      handleGenerate();
    }
  }, []);

  return (
    <aside className="w-80 flex-shrink-0 bg-white border-r border-gray-200 h-screen overflow-y-auto flex flex-col shadow-sm">
      <div className="p-5 border-b border-gray-100 flex items-center gap-3">
        <div className="bg-emerald-100 p-2 rounded-lg">
          <Settings className="w-5 h-5 text-emerald-600" />
        </div>
        <h1 className="text-lg font-bold text-gray-800 tracking-tight">数学题生成器</h1>
      </div>

      <div className="p-5 space-y-8 flex-1">
        {/* 年级选择 */}
        <section>
          <h2 className="text-sm font-semibold text-gray-700 mb-3">1. 选择年级</h2>
          <div className="grid grid-cols-3 gap-2">
            {([1, 2, 3, 4, 5, 6] as Grade[]).map((g) => (
              <button
                key={g}
                onClick={() => handleGradeChange(g)}
                className={cn(
                  "py-2 px-1 rounded-md text-sm font-medium transition-all duration-200 border",
                  config.grade === g
                    ? "bg-emerald-50 border-emerald-500 text-emerald-700 shadow-sm"
                    : "bg-white border-gray-200 text-gray-600 hover:border-emerald-300 hover:bg-gray-50"
                )}
              >
                {g}年级
              </button>
            ))}
          </div>
        </section>

        {/* 题型选择 */}
        <section>
          <h2 className="text-sm font-semibold text-gray-700 mb-3 flex justify-between items-center">
            <span>2. 勾选题型</span>
            <span className="text-xs font-normal text-gray-400">至少选一项</span>
          </h2>
          <div className="space-y-2 bg-gray-50 p-3 rounded-lg border border-gray-100">
            {GRADE_TOPICS[config.grade].map((topic) => (
              <label key={topic.id} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={config.topics.includes(topic.id)}
                  onChange={() => handleTopicToggle(topic.id)}
                  className="w-4 h-4 text-emerald-600 rounded border-gray-300 focus:ring-emerald-500 cursor-pointer"
                />
                <span className="text-sm text-gray-700 group-hover:text-emerald-700 transition-colors">{topic.name}</span>
              </label>
            ))}
          </div>
        </section>

        {/* 题目参数 */}
        <section className="space-y-5">
          <h2 className="text-sm font-semibold text-gray-700">3. 题目参数</h2>
          
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm text-gray-600">题目数量: {config.count}道</label>
              <div className="flex gap-1">
                {[20, 50, 100].map(n => (
                  <button 
                    key={n}
                    onClick={() => setConfig({ count: n })}
                    className="text-xs px-2 py-1 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded transition-colors"
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              step="5"
              value={config.count}
              onChange={(e) => setConfig({ count: Number(e.target.value) })}
              className="w-full accent-emerald-600"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600 block mb-2">难度层级</label>
            <div className="flex bg-gray-100 p-1 rounded-lg">
              {(['basic', 'improve', 'extend'] as Difficulty[]).map((d) => (
                <button
                  key={d}
                  onClick={() => setConfig({ difficulty: d })}
                  className={cn(
                    "flex-1 py-1.5 text-xs font-medium rounded-md transition-all",
                    config.difficulty === d
                      ? "bg-white text-emerald-700 shadow-sm"
                      : "text-gray-500 hover:text-gray-700"
                  )}
                >
                  {d === 'basic' ? '基础' : d === 'improve' ? '提升' : '拓展'}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 排版设置 */}
        <section className="space-y-4">
          <h2 className="text-sm font-semibold text-gray-700">4. 排版设置</h2>

          <div>
            <label className="text-sm text-gray-600 flex justify-between mb-2">
              <span>每题行间距</span>
              <span className="text-gray-400">{config.spacing}px</span>
            </label>
            <input
              type="range"
              min="16"
              max="80"
              step="4"
              value={config.spacing}
              onChange={(e) => setConfig({ spacing: Number(e.target.value) })}
              className="w-full accent-emerald-600"
            />
          </div>

          <div className="space-y-2 pt-2">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={config.showNumber}
                onChange={(e) => setConfig({ showNumber: e.target.checked })}
                className="w-4 h-4 text-emerald-600 rounded border-gray-300"
              />
              <span className="text-sm text-gray-600">显示题号</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={config.showAnswerSpace}
                onChange={(e) => setConfig({ showAnswerSpace: e.target.checked })}
                className="w-4 h-4 text-emerald-600 rounded border-gray-300"
              />
              <span className="text-sm text-gray-600">每题下方预留空白答题区</span>
            </label>
          </div>
        </section>
      </div>

      <div className="p-5 border-t border-gray-100 bg-gray-50/50">
        <button
          onClick={handleGenerate}
          className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium shadow-sm hover:shadow transition-all flex justify-center items-center gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          一键生成题目
        </button>
      </div>
    </aside>
  );
};
