import React, { useRef, useState } from 'react';
import { useStore } from '../store';
import { Download, Printer, Image as ImageIcon, LayoutList, ZoomIn, ZoomOut } from 'lucide-react';
import html2pdf from 'html2pdf.js';
import * as htmlToImage from 'html-to-image';
import { cn } from './Sidebar';

export const PreviewArea: React.FC = () => {
  const { config, problems } = useStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(0.7);

  const handlePrint = () => {
    // temporarily disable zoom before print
    const originalZoom = zoom;
    setZoom(1);
    
    // allow react state to settle before printing
    setTimeout(() => {
      window.print();
      setZoom(originalZoom);
    }, 100);
  };

  const handleExportPDF = async () => {
    if (!containerRef.current) return;
    const element = containerRef.current;
    
    // Create a temporary container for PDF export to avoid CSS layout issues
    const clone = element.cloneNode(true) as HTMLElement;
    clone.style.display = 'block';
    clone.style.margin = '0';
    clone.style.padding = '0';
    clone.style.width = isHorizontal ? '1123px' : '794px';
    clone.style.gap = '0'; // clear gap from flex
    
    // Fix last child page break for html2pdf
    const pages = clone.querySelectorAll('.a4-page');
    for (let i = 0; i < pages.length; i++) {
      const page = pages[i] as HTMLElement;
      // Force block display to override flex-shrink/wrap behavior in PDF capture
      page.style.display = 'block';
      page.style.position = 'relative';
      // Prevent html2pdf from adding an extra blank page
      if (i === pages.length - 1) {
        page.style.pageBreakAfter = 'avoid';
        page.style.breakAfter = 'avoid';
        page.style.marginBottom = '0';
        page.style.borderBottom = 'none';
        page.style.paddingBottom = '0';
        // Sometimes the last element has extra bottom margin pushing the content
        const lastChild = page.lastElementChild as HTMLElement;
        if (lastChild) lastChild.style.marginBottom = '0';
      } else {
        page.style.pageBreakAfter = 'always';
        page.style.breakAfter = 'page';
      }
    }

    // Position clone off-screen
    clone.style.position = 'absolute';
    clone.style.left = '-9999px';
    clone.style.top = '0';
    clone.style.transform = 'none'; // reset zoom
    document.body.appendChild(clone);

    // Wait for the clone to be rendered
    await new Promise(resolve => setTimeout(resolve, 100));

    const opt = {
      margin: 0, 
      filename: `小学${config.grade}年级数学练习题.pdf`,
      image: { type: 'jpeg' as const, quality: 0.98 },
      html2canvas: { 
        scale: 2, 
        useCORS: true, 
        windowWidth: isHorizontal ? 1123 : 794,
        scrollY: 0
      },
      jsPDF: { 
        unit: 'mm', 
        format: 'a4', 
        orientation: (config.layout === 'horizontal' ? 'landscape' : 'portrait') as 'landscape' | 'portrait'
      }
    };

    await html2pdf().set(opt).from(clone).save();
    document.body.removeChild(clone);
  };

  const handleExportImage = async () => {
    if (!containerRef.current) return;
    const pages = containerRef.current.querySelectorAll('.a4-page');
    
    for (let i = 0; i < pages.length; i++) {
      const page = pages[i] as HTMLElement;
      try {
        const dataUrl = await htmlToImage.toJpeg(page, { quality: 0.95, pixelRatio: 2 });
        const link = document.createElement('a');
        link.download = `小学${config.grade}年级数学练习题_第${i + 1}页.jpg`;
        link.href = dataUrl;
        link.click();
      } catch (err) {
        console.error('导出图片失败', err);
      }
    }
  };

  // Estimate problems per page
  const isHorizontal = config.layout === 'horizontal';
  const columns = config.columns || (isHorizontal ? 4 : 3); // As per PRD: 横版默认3-4列题目，竖版默认2-3列题目。
  
  // A4 dimensions in pixels (96 DPI)
  // Portrait: 794 x 1123, Landscape: 1123 x 794
  // Margin 2cm ≈ 76px. Title height ≈ 80px.
  const availableHeight = (isHorizontal ? 794 : 1123) - 76 * 2 - 80;
  
  // Base problem height + spacing. Add more if answer space is needed.
  const answerSpaceHeight = config.showAnswerSpace && config.answerMode !== 'attached' ? 40 : 0;
  const problemHeight = 32 + config.spacing + answerSpaceHeight;
  
  const problemsPerColumn = Math.max(1, Math.floor(availableHeight / problemHeight));
  const problemsPerPage = problemsPerColumn * columns;

  const chunks = [];
  for (let i = 0; i < problems.length; i += problemsPerPage) {
    chunks.push(problems.slice(i, i + problemsPerPage));
  }

  const today = new Date().toISOString().split('T')[0];

  return (
    <main className="flex-1 bg-gray-100 flex flex-col h-screen overflow-hidden relative">
      {/* Top Action Bar */}
      <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shadow-sm z-10 flex-shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-gray-600 bg-gray-50 px-3 py-1.5 rounded-md text-sm border border-gray-200">
            <LayoutList className="w-4 h-4" />
            <span>共 {problems.length} 道题</span>
            <span className="text-gray-300">|</span>
            <span>预计 {chunks.length} 页 A4</span>
          </div>

          <div className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-md text-sm border border-gray-200">
            <span className="text-gray-600">答案显示:</span>
            <select 
              value={config.answerMode}
              onChange={(e) => useStore.getState().setConfig({ answerMode: e.target.value as any })}
              className="bg-transparent border-none outline-none font-medium text-emerald-700 cursor-pointer"
            >
              <option value="separate">试卷与答案分开</option>
              <option value="attached">题目后附带答案</option>
              <option value="none">仅显示题目(无答案)</option>
            </select>
          </div>

          <div className="flex items-center gap-2 bg-gray-50 px-2 py-1.5 rounded-md text-sm border border-gray-200">
            <span className="text-gray-600">列数:</span>
            <select 
              value={columns}
              onChange={(e) => useStore.getState().setConfig({ columns: Number(e.target.value) })}
              className="bg-transparent border-none outline-none font-medium text-emerald-700 cursor-pointer"
            >
              {config.layout === 'horizontal' ? (
                <>
                  <option value={3}>3列</option>
                  <option value={4}>4列</option>
                </>
              ) : (
                <>
                  <option value={2}>2列</option>
                  <option value={3}>3列</option>
                </>
              )}
            </select>
          </div>

          <div className="flex items-center gap-2 bg-gray-50 px-2 py-1.5 rounded-md text-sm border border-gray-200">
            <span className="text-gray-600">A4预览:</span>
            <select 
              value={config.layout}
              onChange={(e) => useStore.getState().setConfig({ 
                layout: e.target.value as any,
                columns: e.target.value === 'horizontal' ? 4 : 3 
              })}
              className="bg-transparent border-none outline-none font-medium text-emerald-700 cursor-pointer"
            >
              <option value="horizontal">横向(风景)</option>
              <option value="vertical">纵向(肖像)</option>
            </select>
          </div>

          <div className="flex items-center gap-2 bg-gray-50 px-2 py-1.5 rounded-md text-sm border border-gray-200">
            <button 
              onClick={() => setZoom(Math.max(0.3, zoom - 0.1))}
              className="p-1 hover:bg-gray-200 rounded text-gray-600 transition-colors"
              title="缩小"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="w-12 text-center text-gray-600">{Math.round(zoom * 100)}%</span>
            <button 
              onClick={() => setZoom(Math.min(1.5, zoom + 0.1))}
              className="p-1 hover:bg-gray-200 rounded text-gray-600 transition-colors"
              title="放大"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex gap-3">
          <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors shadow-sm text-sm font-medium">
            <Printer className="w-4 h-4" />
            直接打印
          </button>
          <button onClick={handleExportPDF} className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors shadow-sm text-sm font-medium">
            <Download className="w-4 h-4" />
            导出 PDF
          </button>
          <button onClick={handleExportImage} className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors shadow-sm text-sm font-medium">
            <ImageIcon className="w-4 h-4" />
            导出图片
          </button>
        </div>
      </header>

      {/* Preview Area (Scrollable) */}
      <div className="flex-1 overflow-auto p-8 preview-scroll-container bg-gray-200">
        <div 
          className="flex flex-wrap justify-center gap-8 print-container mx-auto transition-transform origin-top"
          style={{
            transform: `scale(${zoom})`,
            width: isHorizontal ? 'fit-content' : 'auto',
            minWidth: '100%',
            paddingBottom: `${Math.max(0, (1 - zoom) * 1000)}px` // Prevent cut-off when scaled down
          }}
        >
          <div ref={containerRef} className="flex flex-wrap justify-center gap-8 w-full print:block print:w-full">
            {chunks.map((chunk, pageIndex) => (
              <div
                key={pageIndex}
                className={cn(
                  "a4-page bg-white shadow-xl flex-shrink-0 relative box-border print:shadow-none print:w-full print:h-auto print:mx-0",
                  isHorizontal ? "w-[1123px] h-[794px]" : "w-[794px] h-[1123px]"
                )}
                style={{
                  padding: '2cm',
                }}
              >
              <div className="text-center mb-6">
                <h1 className="text-2xl font-bold text-black font-serif tracking-wider">
                  小学{config.grade}年级数学练习题
                </h1>
                <div className="text-sm text-gray-500 mt-2 font-serif">
                  日期：{today} &nbsp;&nbsp;&nbsp;&nbsp; 姓名：__________ &nbsp;&nbsp;&nbsp;&nbsp; 班级：__________ &nbsp;&nbsp;&nbsp;&nbsp; 得分：__________
                </div>
              </div>

              <div 
                className="problems-grid w-full"
                style={{ 
                  columnCount: columns, 
                  columnGap: '2rem',
                }}
              >
                {chunk.map((p, idx) => {
                  const globalIdx = pageIndex * problemsPerPage + idx + 1;
                  return (
                    <div 
                      key={p.id} 
                      className="break-inside-avoid text-black font-serif text-lg leading-tight w-full inline-block"
                      style={{ marginBottom: `${config.spacing}px` }}
                    >
                      <div className="flex items-start">
                        {config.showNumber && (
                          <span className="mr-2 font-bold w-6 text-right flex-shrink-0">{globalIdx}.</span>
                        )}
                        <span className="flex-1">
                          {p.expression}
                          {config.answerMode === 'attached' && (
                            <span className="text-red-600 font-bold ml-2 underline underline-offset-4 decoration-red-300">
                              {p.answer}
                            </span>
                          )}
                        </span>
                      </div>
                      {config.showAnswerSpace && config.answerMode !== 'attached' && (
                        <div className="h-10 border-b border-dashed border-gray-300 opacity-50 ml-8 w-3/4" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Answer Pages (If separate) */}
          {config.answerMode === 'separate' && chunks.map((chunk, pageIndex) => (
            <div
              key={`ans-${pageIndex}`}
              className={cn(
                "a4-page bg-white shadow-xl flex-shrink-0 relative box-border",
                isHorizontal ? "w-[1123px] h-[794px]" : "w-[794px] h-[1123px]"
              )}
              style={{
                padding: '2cm',
              }}
            >
              <div className="text-center mb-6">
                <h1 className="text-2xl font-bold text-black font-serif tracking-wider">
                  小学{config.grade}年级数学练习题 (参考答案)
                </h1>
                <div className="text-sm text-gray-500 mt-2 font-serif">
                  对应第 {pageIndex + 1} 页
                </div>
              </div>

              <div 
                className="problems-grid w-full"
                style={{ 
                  columnCount: columns, 
                  columnGap: '2rem',
                }}
              >
                {chunk.map((p, idx) => {
                  const globalIdx = pageIndex * problemsPerPage + idx + 1;
                  return (
                    <div 
                      key={p.id} 
                      className="break-inside-avoid text-black font-serif text-lg leading-tight w-full inline-block"
                      style={{ marginBottom: `${Math.min(config.spacing, 20)}px` }}
                    >
                      <div className="flex items-start">
                        {config.showNumber && (
                          <span className="mr-2 font-bold w-6 text-right flex-shrink-0">{globalIdx}.</span>
                        )}
                        <span className="flex-1">
                          {p.expression}
                          <span className="text-red-600 font-bold ml-2">
                            {p.answer}
                          </span>
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
          </div>
        </div>
      </div>
    </main>
  );
};
