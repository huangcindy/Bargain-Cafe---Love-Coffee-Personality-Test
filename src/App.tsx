/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coffee, Heart, AlertTriangle, Ship, ArrowRight, RotateCcw, Share2, Sparkles } from 'lucide-react';
import { QUESTIONS, RESULTS } from './data';
import { OptionType } from './types';

export default function App() {
  const [step, setStep] = useState<'cover' | 'quiz' | 'result'>('cover');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<OptionType[]>([]);

  const handleStart = () => {
    setStep('quiz');
    setCurrentQuestionIndex(0);
    setAnswers([]);
  };

  const handleBackToCover = () => {
    setStep('cover');
    setCurrentQuestionIndex(0);
    setAnswers([]);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: '你的戀愛咖啡人格測驗',
          text: `我的戀愛咖啡人格是《${resultData?.name}》！快來測測看你的隱藏戀愛體質。`,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        alert('連結已複製到剪貼簿！');
      } catch (err) {
        console.error('Failed to copy: ', err);
      }
    }
  };

  const handleAnswer = (optionId: OptionType) => {
    const newAnswers = [...answers, optionId];
    setAnswers(newAnswers);

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setStep('result');
    }
  };

  const resultType = useMemo(() => {
    if (step !== 'result' || answers.length === 0) return null;
    const counts: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
    answers.forEach((ans) => {
      counts[ans] = (counts[ans] || 0) + 1;
    });
    
    let maxCount = -1;
    let result: string = 'A';
    // Prioritize A, then B, C, D if tied
    ['A', 'B', 'C', 'D'].forEach(type => {
      if (counts[type] > maxCount) {
        maxCount = counts[type];
        result = type;
      }
    });
    return result;
  }, [answers, step]);

  const resultData = resultType ? RESULTS[resultType] : null;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 paper-texture selection:bg-[#C5A880]/20">
      <AnimatePresence mode="wait">
        {step === 'cover' && (
          <motion.div
            key="cover"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="max-w-md w-full bg-white p-8 md:p-10 rounded-[2.5rem] retro-border retro-shadow text-center space-y-10 relative overflow-hidden"
          >
            {/* Background elements */}
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#F9F6F1] rounded-full blur-3xl opacity-50" />
            <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-[#C5A880]/10 rounded-full blur-3xl opacity-50" />

            <div className="space-y-6 relative">
              <div className="inline-flex items-center justify-center p-5 bg-[#F5F2ED] rounded-full text-[#C5A880] mb-2">
                <Coffee size={40} className="stroke-[1.5px]" />
              </div>
              <div className="space-y-2">
                <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#2D2A26] leading-[1.1]">
                  你的戀愛<br />咖啡人格測驗
                </h1>
                <div className="flex items-center justify-center gap-2 mt-4">
                  <div className="h-[1px] w-8 bg-[#C5A880]" />
                  <p className="text-sm md:text-base text-[#C5A880] font-bold tracking-[0.2em] uppercase">
                    LOVE COFFEE PERSONALITY
                  </p>
                  <div className="h-[1px] w-8 bg-[#C5A880]" />
                </div>
              </div>
              <p className="text-gray-500 font-medium leading-relaxed">
                九道戀愛題，測出你隱藏的戀愛體質<br />
                你是超甜系、初戀型、渣男系還是暈船系？
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 relative">
              {[
                { icon: '💘', label: '超甜系', color: 'bg-rose-50', text: 'text-rose-700' },
                { icon: '🌹', label: '初戀系', color: 'bg-emerald-50', text: 'text-emerald-700' },
                { icon: '😽', label: '渣男系', color: 'bg-red-50', text: 'text-red-700' },
                { icon: '🫠', label: '暈船系', color: 'bg-orange-50', text: 'text-orange-700' },
              ].map((item) => (
                <div key={item.label} className={`${item.color} ${item.text} p-3 rounded-2xl border border-black/5 flex items-center justify-center gap-2 text-sm font-bold`}>
                  <span>{item.icon}</span> {item.label}
                </div>
              ))}
            </div>

            <button
              id="start-btn"
              onClick={handleStart}
              className="w-full py-5 bg-[#2D2A26] text-white rounded-full font-bold text-xl hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center group relative z-10"
            >
              開始測驗
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        )}

        {step === 'quiz' && (
          <motion.div
            key={`quiz-${currentQuestionIndex}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="max-w-md w-full space-y-10"
          >
            <div className="flex justify-between items-center px-4">
              <div className="flex items-baseline gap-2">
                <span className="font-serif italic text-5xl text-[#C5A880] leading-none">
                  {currentQuestionIndex + 1}
                </span>
                <span className="text-sm font-bold text-gray-400 mt-2">/ 09</span>
              </div>
              <div className="flex gap-1">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div 
                    key={i} 
                    className={`h-1 w-4 rounded-full transition-all duration-500 ${i <= currentQuestionIndex ? 'bg-[#C5A880] w-6' : 'bg-gray-200'}`} 
                  />
                ))}
              </div>
            </div>

            <div className="bg-white p-8 md:p-10 rounded-[2.5rem] retro-border retro-shadow space-y-10">
              <h2 className="text-2xl md:text-3xl font-bold leading-snug text-[#2D2A26]">
                {QUESTIONS[currentQuestionIndex].text}
              </h2>

              <div className="space-y-4">
                {QUESTIONS[currentQuestionIndex].options.map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => handleAnswer(opt.id)}
                    className="w-full p-5 text-left bg-[#F9F6F1]/50 border border-transparent hover:border-[#C5A880] hover:bg-white rounded-[1.5rem] transition-all font-medium group flex items-start gap-4"
                  >
                    <div className="min-w-[28px] h-7 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-xs font-bold text-gray-400 group-hover:bg-[#C5A880] group-hover:border-[#C5A880] group-hover:text-white transition-all shadow-sm">
                      {opt.id}
                    </div>
                    <span className="text-[#2D2A26] leading-relaxed pt-0.5">{opt.text}</span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {step === 'result' && resultData && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-xl w-full bg-white rounded-[3.5rem] overflow-hidden retro-border retro-shadow flex flex-col relative"
          >
            <div className="absolute top-8 left-8 z-20">
              <div className="flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-md rounded-full shadow-sm border border-black/5">
                <Sparkles size={14} className="text-[#C5A880]" />
                <span className="text-xs font-bold tracking-widest text-[#2D2A26] uppercase">性格結果</span>
              </div>
            </div>

            <div className="relative h-96 bg-[#fdf7ea] flex items-center justify-center p-12 overflow-hidden">
               {/* Aesthetic abstract shapes */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#C5A880]/10 rounded-full -mr-20 -mt-20 blur-3xl" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-100/30 rounded-full -ml-20 -mb-20 blur-3xl opacity-60" />
              
              <motion.img
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.3, type: 'spring' }}
                src={resultData.image}
                alt={resultData.name}
                className="h-full w-full object-contain relative z-10 drop-shadow-[0_20px_50px_rgba(0,0,0,0.15)]"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="p-8 md:p-12 space-y-10 relative">
              <div className="space-y-3 text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#F5F2ED] text-[#C5A880] text-sm font-bold">
                  {resultData.type === 'A' && <Heart size={14} />}
                  {resultData.type === 'B' && <Coffee size={14} />}
                  {resultData.type === 'C' && <span className="text-lg">😽</span>}
                  {resultData.type === 'D' && <Ship size={14} />}
                  {resultData.title}
                </div>
                <h1 className="text-4xl md:text-5xl font-serif font-bold text-[#2D2A26] tracking-tight">
                  《{resultData.name}》
                </h1>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <h3 className="font-bold text-[#C5A880] text-sm tracking-widest uppercase flex items-center gap-2">
                    風味註解 FLAVOR NOTE
                  </h3>
                  <p className="text-[#2D2A26] leading-relaxed font-medium italic opacity-80">
                    「{resultData.flavorNote}」
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="font-bold text-[#C5A880] text-sm tracking-widest uppercase flex items-center gap-2">
                    戀愛特質 TRAITS
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {resultData.traits}
                  </p>
                </div>
              </div>

              <div className="pt-6 grid grid-cols-2 gap-4">
                <button
                  id="restart-btn"
                  onClick={handleBackToCover}
                  className="flex items-center justify-center gap-2 py-5 border-2 border-[#2D2A26] rounded-full font-bold hover:bg-[#2D2A26] hover:text-white transition-all shadow-sm hover:shadow-md"
                >
                  <RotateCcw size={18} />
                  再測一次
                </button>
                <button
                  id="share-btn"
                  onClick={handleShare}
                  className="flex items-center justify-center gap-2 py-5 bg-[#2D2A26] text-white rounded-full font-bold hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl active:translate-y-0 relative overflow-hidden"
                >
                  <Share2 size={18} />
                  分享測驗
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="mt-12 text-center space-y-2 opacity-30 group hover:opacity-100 transition-opacity">
        <p className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#2D2A26]">
          © 2026 LOVE COFFEE LABS • BARGAIN CAFE
        </p>
        <div className="h-[1px] w-12 bg-[#2D2A26] mx-auto" />
      </footer>
    </div>
  );
}
