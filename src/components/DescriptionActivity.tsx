import React, { useState } from 'react';
import { Eye, Mic, RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import { DESCRIPTION_PATTERNS, PptImageSlotId } from '../data/lessonData';
import { StoredImageMap } from '../utils/imageStore';
import { PptImageFrame } from './PptImageFrame';
import { playClickSound, speakIndonesian } from '../utils/audio';

interface DescriptionActivityProps {
  images: StoredImageMap;
  soundEnabled: boolean;
  onUploadImage: (slotId: PptImageSlotId, file: File) => void;
  onRemoveImage: (slotId: PptImageSlotId) => void;
}

const STORAGE_KEY = 'cat_adventure_student_descriptions_v1';

export const DescriptionActivity: React.FC<DescriptionActivityProps> = ({
  images,
  soundEnabled,
  onUploadImage,
  onRemoveImage,
}) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [showAll, setShowAll] = useState<boolean>(false);
  const [answers, setAnswers] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, string>) : {};
    } catch {
      return {};
    }
  });

  const handleAnswerChange = (id: string, value: string) => {
    const next = { ...answers, [id]: value };
    setAnswers(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const handleClearAnswers = () => {
    playClickSound(soundEnabled);
    setAnswers({});
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const visiblePatterns = showAll
    ? DESCRIPTION_PATTERNS
    : [DESCRIPTION_PATTERNS[activeIndex]];

  const assembledSentences = DESCRIPTION_PATTERNS.map((p) => {
    const val = (answers[p.id] || '').trim();
    if (!val) return null;
    const base = p.prefix.replace('...', '').trim();
    return `${base} ${val}.`;
  }).filter(Boolean) as string[];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Storytelling Stage with Original PPT Cat Image */}
      <div className="lg:col-span-5 space-y-3">
        <div className="rounded-3xl bg-gradient-to-b from-[#FFB66D]/35 to-[#FFF3DF] border-2 border-[#FFB66D] p-3">
          <div className="flex items-center justify-center gap-2 pb-2 text-sm font-display font-bold text-[#594438]">
            <Mic className="w-4 h-4 text-[#D97724]" />
            <span>Panggung Bercerita</span>
          </div>
          <PptImageFrame
            slotId="kucing_mendeskripsikan"
            imageUrl={images.kucing_mendeskripsikan}
            onUploadImage={onUploadImage}
            onRemoveImage={onRemoveImage}
            maxHeightClass="max-h-[300px]"
          />
        </div>

        {/* Live Student Story Preview */}
        {assembledSentences.length > 0 && (
          <div className="rounded-2xl bg-[#E1F3FF] border-2 border-[#A9DDF5] p-4 space-y-2 animate-gentle-pop">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold text-[#0284C7] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                <span>Hasil Cerita Murid</span>
              </p>
              <button
                type="button"
                onClick={() => speakIndonesian(assembledSentences.join(' '), true)}
                className="px-2.5 py-1 rounded-lg bg-white border border-[#A9DDF5] text-xs font-bold text-[#594438] flex items-center gap-1 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5 text-[#D97724]" />
                <span>Bacakan</span>
              </button>
            </div>
            <p className="font-display font-semibold text-base md:text-lg text-[#594438] leading-relaxed">
              &ldquo;{assembledSentences.join(' ')}&rdquo;
            </p>
          </div>
        )}
      </div>

      {/* Right: Sentence Pattern Cards & Teacher Answer Input */}
      <div className="lg:col-span-7 rounded-3xl bg-white border-2 border-[#A9DDF5] p-5 md:p-6 storybook-shadow space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {DESCRIPTION_PATTERNS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  playClickSound(soundEnabled);
                  setShowAll(false);
                  setActiveIndex(idx);
                }}
                className={`px-3.5 py-2 rounded-xl font-display font-bold text-sm cursor-pointer transition-colors ${
                  !showAll && activeIndex === idx
                    ? 'bg-[#FFB66D] text-[#3D2D24]'
                    : 'bg-[#FFF3DF] text-[#594438] hover:bg-[#ffe5bc]'
                }`}
              >
                Pola {idx + 1}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playClickSound(soundEnabled);
                setShowAll((v) => !v);
              }}
              className="tactile-button px-4 py-2 rounded-xl bg-[#E1F3FF] text-[#3D2D24] font-bold text-xs md:text-sm flex items-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-4 h-4 text-[#0284C7]" />
              <span>{showAll ? 'Tampilkan Satu per Satu' : 'Tampilkan Semua Pola'}</span>
            </button>

            {Object.keys(answers).length > 0 && (
              <button
                type="button"
                onClick={handleClearAnswers}
                title="Hapus semua jawaban"
                className="px-3 py-2 rounded-xl bg-white border border-[#594438]/15 text-xs font-semibold text-[#7D6455] hover:text-[#594438] flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Pattern Input Cards */}
        <div className="space-y-4">
          {visiblePatterns.map((pattern) => {
            const idx = DESCRIPTION_PATTERNS.findIndex((item) => item.id === pattern.id);
            return (
              <div
                key={pattern.id}
                className="rounded-2xl bg-[#FFF3DF]/80 border border-[#FFB66D] p-4 md:p-5 space-y-2.5 animate-gentle-pop"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-extrabold text-xl md:text-2xl text-[#594438]">
                    {idx + 1}. {pattern.prefix}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      speakIndonesian(
                        `${pattern.prefix.replace('...', '')} ${answers[pattern.id] || ''}`,
                        true
                      )
                    }
                    className="p-2 rounded-xl bg-white border border-[#594438]/15 text-[#D97724] hover:bg-[#E1F3FF] cursor-pointer"
                    title="Bacakan pola kalimat"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <label className="block">
                  <span className="text-xs font-semibold text-[#7D6455]">
                    Ketik jawaban lisan murid di sini:
                  </span>
                  <input
                    type="text"
                    value={answers[pattern.id] || ''}
                    onChange={(e) => handleAnswerChange(pattern.id, e.target.value)}
                    placeholder={pattern.placeholder}
                    className="mt-1.5 w-full rounded-xl bg-white border-2 border-[#A9DDF5] focus:border-[#D97724] focus:outline-none px-4 py-3 text-base md:text-lg font-semibold text-[#594438] placeholder:text-[#7D6455]/50"
                  />
                </label>
              </div>
            );
          })}
        </div>

        {!showAll && (
          <div className="flex justify-between items-center pt-1">
            <button
              type="button"
              disabled={activeIndex <= 0}
              onClick={() => {
                playClickSound(soundEnabled);
                setActiveIndex((i) => Math.max(0, i - 1));
              }}
              className="px-4 py-2 rounded-xl bg-[#E1F3FF] disabled:opacity-45 text-[#3D2D24] font-bold text-sm cursor-pointer disabled:cursor-not-allowed"
            >
              Pola Sebelumnya
            </button>
            <button
              type="button"
              disabled={activeIndex >= DESCRIPTION_PATTERNS.length - 1}
              onClick={() => {
                playClickSound(soundEnabled);
                setActiveIndex((i) =>
                  Math.min(DESCRIPTION_PATTERNS.length - 1, i + 1)
                );
              }}
              className="px-4 py-2 rounded-xl bg-[#FFB66D] disabled:opacity-45 text-[#3D2D24] font-bold text-sm cursor-pointer disabled:cursor-not-allowed"
            >
              Pola Berikutnya
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
