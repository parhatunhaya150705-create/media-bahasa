import React, { useEffect, useState } from 'react';
import { BookOpen, Eye, RotateCcw, Square, Volume2 } from 'lucide-react';
import { MIKO_STORY_FULL, MIKO_STORY_SENTENCES, PptImageSlotId } from '../data/lessonData';
import { StoredImageMap } from '../utils/imageStore';
import { PptImageFrame } from './PptImageFrame';
import { isSpeechSupported, playClickSound, speakIndonesian, stopNarration } from '../utils/audio';

interface ReadingActivityProps {
  images: StoredImageMap;
  soundEnabled: boolean;
  onUploadImage: (slotId: PptImageSlotId, file: File) => void;
  onRemoveImage: (slotId: PptImageSlotId) => void;
}

export const ReadingActivity: React.FC<ReadingActivityProps> = ({
  images,
  soundEnabled,
  onUploadImage,
  onRemoveImage,
}) => {
  const [visibleCount, setVisibleCount] = useState<number>(1);
  const [speakingIndex, setSpeakingIndex] = useState<number | null>(null);
  const [isReadingAll, setIsReadingAll] = useState<boolean>(false);

  useEffect(() => {
    return () => {
      stopNarration();
    };
  }, []);

  const readSentenceAt = (index: number, continueChain: boolean) => {
    if (index >= MIKO_STORY_SENTENCES.length) {
      setSpeakingIndex(null);
      setIsReadingAll(false);
      return;
    }

    setVisibleCount((prev) => Math.max(prev, index + 1));
    setSpeakingIndex(index);

    if (!isSpeechSupported()) {
      setSpeakingIndex(null);
      setIsReadingAll(false);
      return;
    }

    speakIndonesian(MIKO_STORY_SENTENCES[index], true, {
      rate: 0.88,
      onEnd: () => {
        if (continueChain) {
          readSentenceAt(index + 1, true);
        } else {
          setSpeakingIndex(null);
        }
      },
      onError: () => {
        setSpeakingIndex(null);
        setIsReadingAll(false);
      },
    });
  };

  const handleReadFullStory = () => {
    playClickSound(soundEnabled);
    if (isReadingAll) {
      stopNarration();
      setIsReadingAll(false);
      setSpeakingIndex(null);
      return;
    }
    setVisibleCount(MIKO_STORY_SENTENCES.length);
    setIsReadingAll(true);
    readSentenceAt(0, true);
  };

  const handleNextSentence = () => {
    playClickSound(soundEnabled);
    if (visibleCount < MIKO_STORY_SENTENCES.length) {
      const next = visibleCount + 1;
      setVisibleCount(next);
    }
  };

  const handleShowAll = () => {
    playClickSound(soundEnabled);
    setVisibleCount(MIKO_STORY_SENTENCES.length);
  };

  const handleReset = () => {
    playClickSound(soundEnabled);
    stopNarration();
    setIsReadingAll(false);
    setSpeakingIndex(null);
    setVisibleCount(1);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
      {/* Left: Original Miko White Cat Illustration */}
      <div className="lg:col-span-5">
        <PptImageFrame
          slotId="kucing_miko_putih"
          imageUrl={images.kucing_miko_putih}
          onUploadImage={onUploadImage}
          onRemoveImage={onRemoveImage}
          maxHeightClass="max-h-[360px]"
        />
      </div>

      {/* Right: Digital Storybook Card */}
      <div className="lg:col-span-7 rounded-3xl bg-[#FFF3DF] border-2 border-[#FFB66D] p-6 md:p-8 storybook-shadow flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#594438]/12">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-white border border-[#FFB66D] flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-[#D97724]" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[#7D6455]">Buku Cerita Digital</p>
              <h3 className="font-display font-bold text-xl text-[#594438]">
                Kisah Kucingku Bernama Miko
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={handleReadFullStory}
            aria-label={isReadingAll ? 'Hentikan pembacaan' : 'Bacakan seluruh cerita'}
            className={`tactile-button px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 cursor-pointer whitespace-nowrap ${
              isReadingAll
                ? 'bg-[#DC2626] text-white'
                : 'bg-white border border-[#A9DDF5] text-[#594438] hover:bg-[#E1F3FF]'
            }`}
          >
            {isReadingAll ? (
              <>
                <Square className="w-4 h-4 fill-white" />
                <span>Berhenti</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4 text-[#D97724]" />
                <span>Bacakan Cerita</span>
              </>
            )}
          </button>
        </div>

        {/* Progressive Sentences */}
        <div className="rounded-2xl bg-white border border-[#594438]/10 p-5 md:p-6 min-h-[190px] flex flex-col justify-center gap-3">
          <p className="text-xl sm:text-2xl md:text-[1.7rem] leading-relaxed font-display font-semibold text-[#594438]">
            {MIKO_STORY_SENTENCES.slice(0, visibleCount).map((sentence, idx) => {
              const isSpoken = speakingIndex === idx;
              return (
                <span
                  key={idx}
                  onClick={() => {
                    playClickSound(soundEnabled);
                    setIsReadingAll(false);
                    readSentenceAt(idx, false);
                  }}
                  title="Klik untuk mendengarkan kalimat ini"
                  className={`inline-block mr-2 mb-1 px-2 py-0.5 rounded-xl transition-colors cursor-pointer animate-gentle-pop ${
                    isSpoken
                      ? 'bg-[#FFB66D] text-[#3D2D24]'
                      : 'hover:bg-[#E1F3FF] text-[#594438]'
                  }`}
                >
                  {sentence}
                </span>
              );
            })}
          </p>
          <p className="text-xs text-[#7D6455] pt-2 border-t border-[#594438]/10">
            Menampilkan {visibleCount} dari {MIKO_STORY_SENTENCES.length} kalimat · Klik kalimat mana
            saja untuk membacakannya
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleNextSentence}
              disabled={visibleCount >= MIKO_STORY_SENTENCES.length}
              className="tactile-button px-5 py-2.5 rounded-xl bg-[#FFB66D] hover:bg-[#fca652] disabled:opacity-45 disabled:cursor-not-allowed text-[#3D2D24] font-display font-bold text-sm md:text-base cursor-pointer whitespace-nowrap"
            >
              Tampilkan Kalimat Berikutnya
            </button>

            <button
              type="button"
              onClick={handleShowAll}
              disabled={visibleCount >= MIKO_STORY_SENTENCES.length}
              className="tactile-button px-4 py-2.5 rounded-xl bg-[#E1F3FF] hover:bg-[#c8e7fd] disabled:opacity-45 disabled:cursor-not-allowed text-[#3D2D24] font-display font-bold text-sm md:text-base flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Eye className="w-4 h-4 text-[#0284C7]" />
              <span>Tampilkan Semua Bacaan</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="px-3.5 py-2 rounded-xl bg-white border border-[#594438]/15 text-[#7D6455] hover:text-[#594438] text-sm font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Ulangi</span>
          </button>
        </div>

        {/* Hidden full accessible copy for screen readers */}
        <span className="sr-only">{MIKO_STORY_FULL}</span>
      </div>
    </div>
  );
};
