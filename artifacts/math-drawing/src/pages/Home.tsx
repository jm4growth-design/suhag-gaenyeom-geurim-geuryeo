import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pencil, Eraser, Undo2, Trash2, Download, Shuffle, Lightbulb } from 'lucide-react';
import { CONCEPTS, Concept } from '../data/concepts';

const BackgroundShapes = () => (
  <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
    <div className="absolute top-10 left-10 w-32 h-32 bg-blue-200/40 rounded-full blur-xl" />
    <div className="absolute top-40 right-20 w-48 h-48 bg-orange-200/40 rounded-full blur-xl" />
    <div className="absolute bottom-20 left-1/4 w-64 h-64 bg-pink-200/40 rounded-full blur-2xl" />
    <div className="absolute bottom-40 right-1/4 w-40 h-40 bg-green-200/40 rounded-full blur-xl" />
    
    <motion.div 
      animate={{ rotate: 360 }} 
      transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
      className="absolute top-20 right-[10%] w-16 h-16 border-[6px] border-yellow-300 opacity-40 rounded-lg" 
    />
    <motion.div 
      animate={{ rotate: -360 }} 
      transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
      className="absolute bottom-20 left-[10%] w-20 h-20 border-[6px] border-blue-300 opacity-40 rounded-full" 
    />
    <motion.div 
      animate={{ rotate: 360 }} 
      transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
      className="absolute top-1/2 left-[5%] w-12 h-12 border-[6px] border-pink-300 opacity-40 rotate-45" 
    />
    <motion.div 
      animate={{ rotate: -360 }} 
      transition={{ duration: 130, repeat: Infinity, ease: "linear" }}
      className="absolute top-1/3 right-[5%] w-14 h-14 border-[6px] border-green-300 opacity-40 rounded-tl-3xl rounded-br-3xl" 
    />
  </div>
);

const COLORS = [
  { value: '#222222', label: '검정' },
  { value: '#e53e3e', label: '빨강' },
  { value: '#3182ce', label: '파랑' },
  { value: '#38a169', label: '초록' },
  { value: '#d69e2e', label: '노랑' }
];

const LINE_WIDTHS = [
  { value: 2, label: '얇게' },
  { value: 5, label: '보통' },
  { value: 12, label: '굵게' }
];

export default function Home() {
  const [currentConcept, setCurrentConcept] = useState<Concept>(() => {
    return CONCEPTS[Math.floor(Math.random() * CONCEPTS.length)];
  });
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const historyRef = useRef<ImageData[]>([]);
  
  const [color, setColor] = useState('#222222');
  const [lineWidth, setLineWidth] = useState(5);
  const [tool, setTool] = useState<'pencil' | 'eraser'>('pencil');
  
  const [canUndo, setCanUndo] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // Keep a mutable ref of the drawing configuration for event listeners
  const configRef = useRef({ color, lineWidth, tool, isDrawing: false });
  useEffect(() => {
    configRef.current = { color, lineWidth, tool, isDrawing: configRef.current.isDrawing };
  }, [color, lineWidth, tool]);

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      const parent = containerRef.current;
      if (!canvas || !parent) return;
      
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let imgData: ImageData | null = null;
      if (canvas.width > 0 && canvas.height > 0) {
        imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      }
      
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
      
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      if (imgData) {
        ctx.putImageData(imgData, 0, 0);
      }
    };
    
    window.addEventListener('resize', handleResize);
    // Allow DOM to settle before getting container dimensions
    setTimeout(handleResize, 50);
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Drawing Events Setup
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const getCoords = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      let clientX, clientY;
      if ('touches' in e) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      } else {
        clientX = (e as MouseEvent).clientX;
        clientY = (e as MouseEvent).clientY;
      }
      return { x: clientX - rect.left, y: clientY - rect.top };
    };

    const onStart = (e: MouseEvent | TouchEvent) => {
      if ('touches' in e) e.preventDefault();
      
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;

      historyRef.current.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
      if (historyRef.current.length > 20) historyRef.current.shift();
      setCanUndo(true);
      setHasDrawn(true);
      
      configRef.current.isDrawing = true;
      const coords = getCoords(e);
      ctx.beginPath();
      ctx.moveTo(coords.x, coords.y);
      
      // Draw a dot immediately for taps
      ctx.strokeStyle = configRef.current.tool === 'eraser' ? '#ffffff' : configRef.current.color;
      ctx.lineWidth = configRef.current.lineWidth;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineTo(coords.x, coords.y);
      ctx.stroke();
    };

    const onMove = (e: MouseEvent | TouchEvent) => {
      if ('touches' in e) e.preventDefault();
      if (!configRef.current.isDrawing) return;
      
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      
      const coords = getCoords(e);
      ctx.strokeStyle = configRef.current.tool === 'eraser' ? '#ffffff' : configRef.current.color;
      ctx.lineWidth = configRef.current.lineWidth;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineTo(coords.x, coords.y);
      ctx.stroke();
    };

    const onEnd = (e: MouseEvent | TouchEvent) => {
      if ('touches' in e) e.preventDefault();
      if (!configRef.current.isDrawing) return;
      
      configRef.current.isDrawing = false;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.closePath();
      }
    };

    canvas.addEventListener('mousedown', onStart);
    canvas.addEventListener('mousemove', onMove);
    canvas.addEventListener('mouseup', onEnd);
    canvas.addEventListener('mouseleave', onEnd);
    
    canvas.addEventListener('touchstart', onStart, { passive: false });
    canvas.addEventListener('touchmove', onMove, { passive: false });
    canvas.addEventListener('touchend', onEnd, { passive: false });
    canvas.addEventListener('touchcancel', onEnd, { passive: false });

    return () => {
      canvas.removeEventListener('mousedown', onStart);
      canvas.removeEventListener('mousemove', onMove);
      canvas.removeEventListener('mouseup', onEnd);
      canvas.removeEventListener('mouseleave', onEnd);
      
      canvas.removeEventListener('touchstart', onStart);
      canvas.removeEventListener('touchmove', onMove);
      canvas.removeEventListener('touchend', onEnd);
      canvas.removeEventListener('touchcancel', onEnd);
    };
  }, []);

  const undo = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx && historyRef.current.length > 0) {
      const previousState = historyRef.current.pop();
      if (previousState) {
        ctx.putImageData(previousState, 0, 0);
        setCanUndo(historyRef.current.length > 0);
        setHasDrawn(historyRef.current.length > 0);
      }
    }
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      historyRef.current.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
      if (historyRef.current.length > 20) historyRef.current.shift();
      setCanUndo(true);

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      setHasDrawn(false);
    }
  };

  const savePNG = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    const date = new Date().toISOString().split('T')[0];
    a.download = `${currentConcept.word}_${date}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const getRandomConcept = () => {
    const others = CONCEPTS.filter(c => c.word !== currentConcept.word);
    return others[Math.floor(Math.random() * others.length)];
  };

  const handleNextConcept = () => {
    if (hasDrawn) {
      setShowModal(true);
    } else {
      switchConcept();
    }
  };

  const switchConcept = () => {
    setCurrentConcept(getRandomConcept());
    
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    historyRef.current = [];
    setCanUndo(false);
    setHasDrawn(false);
    setShowModal(false);
    setShowHint(false);
  };

  return (
    <div className="min-h-[100dvh] w-full font-sans text-gray-900 relative overflow-x-hidden selection:bg-orange-200">
      <BackgroundShapes />
      
      <main className="max-w-5xl mx-auto px-4 py-8 sm:py-12 flex flex-col min-h-[100dvh]">
        {/* Header Section */}
        <div className="text-center mb-8 shrink-0">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 text-orange-600 rounded-full font-bold text-sm sm:text-base mb-6 shadow-sm">
            <Pencil className="w-4 h-4" /> 
            <span>그림으로 배우는 수학 개념어</span>
          </div>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentConcept.word}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.4, type: "spring", bounce: 0.4 }}
              className="mb-4"
            >
              <h1 className="text-5xl sm:text-7xl md:text-[6rem] font-black text-gray-900 mb-6 tracking-tight drop-shadow-sm">
                {currentConcept.word}
              </h1>
              <p className="text-lg sm:text-2xl text-gray-700 bg-white/70 inline-block px-6 py-4 rounded-3xl backdrop-blur-md shadow-sm border-2 border-white max-w-2xl mx-auto break-keep leading-relaxed font-medium">
                {currentConcept.description}
              </p>
            </motion.div>
          </AnimatePresence>
          
          <motion.p 
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="text-lg sm:text-xl font-bold text-blue-500 mt-6"
          >
            이 개념을 그림으로 표현해 보세요!
          </motion.p>
        </div>

        {/* Drawing App Section */}
        <div className="flex-1 flex flex-col bg-white/50 backdrop-blur-md p-3 sm:p-5 rounded-[2.5rem] shadow-2xl border-4 border-white">
          
          {/* Toolbar */}
          <div className="flex flex-wrap gap-4 items-center justify-center sm:justify-start bg-white p-3 rounded-2xl shadow-sm border border-gray-100">
            {/* Tool Toggle */}
            <div className="flex gap-2 p-1.5 bg-gray-50 rounded-xl border border-gray-100">
              <button 
                onClick={() => setTool('pencil')}
                className={`p-3 rounded-lg transition-all ${tool === 'pencil' ? 'bg-white shadow text-orange-500 scale-105' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'}`}
                aria-label="연필"
              >
                <Pencil className="w-6 h-6" />
              </button>
              <button 
                onClick={() => setTool('eraser')}
                className={`p-3 rounded-lg transition-all ${tool === 'eraser' ? 'bg-white shadow text-orange-500 scale-105' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'}`}
                aria-label="지우개"
              >
                <Eraser className="w-6 h-6" />
              </button>
            </div>

            {/* Hint Button */}
            <button
              onClick={() => setShowHint(v => !v)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl border-2 font-bold transition-all ${showHint ? 'bg-yellow-100 border-yellow-300 text-yellow-700 shadow-inner' : 'bg-gray-50 border-gray-100 text-gray-500 hover:bg-yellow-50 hover:border-yellow-200 hover:text-yellow-600'}`}
              aria-label="힌트 보기"
            >
              <Lightbulb className="w-5 h-5" />
              <span className="text-sm">{showHint ? '힌트 숨기기' : '힌트 보기'}</span>
            </button>

            <div className="w-px h-10 bg-gray-200 hidden sm:block"></div>

            {/* Colors */}
            <div className="flex gap-2 p-1">
              {COLORS.map(c => (
                <button
                  key={c.value}
                  onClick={() => { setColor(c.value); setTool('pencil'); }}
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full border-[3px] transition-all ${color === c.value && tool === 'pencil' ? 'scale-110 border-gray-300 shadow-md ring-4 ring-orange-200 ring-offset-2' : 'border-transparent hover:scale-105 shadow-sm'}`}
                  style={{ backgroundColor: c.value }}
                  aria-label={c.label}
                />
              ))}
            </div>

            <div className="w-px h-10 bg-gray-200 hidden sm:block"></div>

            {/* Line Widths */}
            <div className="flex gap-2 items-center p-1">
              {LINE_WIDTHS.map(lw => (
                <button
                  key={lw.value}
                  onClick={() => setLineWidth(lw.value)}
                  className={`flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl transition-all ${lineWidth === lw.value ? 'bg-orange-100 text-orange-600 font-bold shadow-inner border border-orange-200' : 'bg-gray-50 text-gray-400 border border-gray-100 hover:bg-gray-100'}`}
                  aria-label={lw.label}
                >
                  <div className="bg-current rounded-full" style={{ width: lw.value + 4, height: lw.value + 4 }} />
                </button>
              ))}
            </div>
          </div>

          {/* Canvas Container */}
          <div 
            ref={containerRef} 
            className="mt-4 flex-1 rounded-3xl overflow-hidden border-[6px] border-white bg-white relative shadow-inner min-h-[40vh]"
          >
            <canvas 
              ref={canvasRef} 
              className="absolute inset-0 w-full h-full touch-none cursor-crosshair"
            />

            {/* Hint Overlay */}
            <AnimatePresence>
              {showHint && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                >
                  {/* Semi-transparent hint card in bottom-right corner */}
                  <div className="absolute bottom-4 right-4 pointer-events-auto">
                    <div className="relative bg-white/85 backdrop-blur-md rounded-3xl shadow-2xl border-2 border-yellow-200 p-3 w-44 sm:w-52">
                      <div className="flex items-center gap-1.5 mb-2">
                        <Lightbulb className="w-4 h-4 text-yellow-500 shrink-0" />
                        <span className="text-xs font-bold text-yellow-700">힌트 예시</span>
                        <button
                          onClick={() => setShowHint(false)}
                          className="ml-auto text-gray-400 hover:text-gray-600 text-lg leading-none"
                          aria-label="힌트 닫기"
                        >
                          ×
                        </button>
                      </div>
                      <div
                        className="w-full aspect-square"
                        dangerouslySetInnerHTML={{ __html: currentConcept.hint }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Lower Actions */}
          <div className="flex justify-between items-center mt-4 gap-4 flex-wrap">
            <div className="flex gap-3">
              <button 
                onClick={undo}
                disabled={!canUndo}
                className="flex items-center gap-2 px-4 py-3 sm:px-6 sm:py-4 rounded-2xl bg-white shadow-sm border-2 border-gray-100 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed font-bold transition-all hover:shadow active:scale-95"
              >
                <Undo2 className="w-5 h-5" />
                <span className="hidden sm:inline">실행 취소</span>
              </button>
              <button 
                onClick={clearCanvas}
                className="flex items-center gap-2 px-4 py-3 sm:px-6 sm:py-4 rounded-2xl bg-white shadow-sm border-2 border-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-500 hover:border-red-100 font-bold transition-all hover:shadow active:scale-95"
              >
                <Trash2 className="w-5 h-5" />
                <span className="hidden sm:inline">전체 지우기</span>
              </button>
            </div>
            
            <button 
              onClick={savePNG}
              className="flex items-center gap-2 px-6 py-3 sm:px-8 sm:py-4 rounded-2xl bg-[#42BDEB] text-white shadow-lg shadow-blue-200 hover:bg-[#31A9D7] font-bold text-lg transition-all hover:scale-105 active:scale-95"
            >
              <Download className="w-6 h-6" />
              <span>그림 저장하기</span>
            </button>
          </div>
        </div>

        {/* Bottom Switch Button */}
        <div className="mt-8 mb-4 flex justify-center shrink-0">
          <button 
            onClick={handleNextConcept}
            className="group relative inline-flex items-center gap-3 px-8 py-5 rounded-full bg-[#FFA61F] text-white text-xl font-black shadow-xl shadow-orange-200 hover:bg-[#F2980C] transition-all hover:-translate-y-1 active:scale-95"
          >
            <Shuffle className="w-7 h-7 group-hover:rotate-180 transition-transform duration-700" />
            <span>다른 개념어 보기</span>
          </button>
        </div>
      </main>
      
      {/* Custom Confirmation Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setShowModal(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-white rounded-[2rem] p-8 max-w-sm w-full shadow-2xl border-4 border-orange-200 z-10"
            >
              <div className="w-16 h-16 bg-orange-100 text-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Trash2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-3 text-center break-keep leading-tight">
                새로운 개념어로 넘어가면<br/>현재 그림이 사라져요.
              </h3>
              <p className="text-center text-gray-500 font-medium mb-8">
                그래도 계속할까요?
              </p>
              <div className="flex gap-4">
                <button 
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-4 rounded-xl font-bold text-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
                >
                  취소
                </button>
                <button 
                  onClick={switchConcept}
                  className="flex-1 py-4 rounded-xl font-bold text-lg bg-[#FFA61F] text-white hover:bg-[#F2980C] transition-colors shadow-md"
                >
                  계속하기
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
