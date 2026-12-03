import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Home,
  LayoutGrid,
  Presentation,
  X,
  ImagePlus,
} from 'lucide-react';
import { SLIDES } from '../data/lessonData';
import { AudioControl } from './AudioControl';
import { playClickSound } from '../utils/audio';

interface NavigationBarProps {
  currentSlide: number;
  totalSlides: number;
  soundEnabled: boolean;
  isPresentation: boolean;
  onToggleSound: () => void;
  onPrev: () => void;
  onNext: () => void;
  onGoToSlide: (slide: number) => void;
  onGoHome: () => void;
  onGoMenu: () => void;
  onTogglePresentation: () => void;
  onOpenAssets: () => void;
}

export const NavigationBar: React.FC<NavigationBarProps> = ({
  currentSlide,
  totalSlides,
  soundEnabled,
  isPresentation,
  onToggleSound,
  onPrev,
  onNext,
  onGoToSlide,
  onGoHome,
  onGoMenu,
  onTogglePresentation,
  onOpenAssets,
}) => {
  const [slidePickerOpen, setSlidePickerOpen] = useState(false);

  // Keyboard ArrowLeft / ArrowRight navigation across all slides
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (currentSlide < totalSlides) {
          onNext();
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (currentSlide > 1) {
          onPrev();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide, totalSlides, onNext, onPrev]);

  const progressPercent = Math.round((currentSlide / totalSlides) * 100);
  const currentInfo = SLIDES[currentSlide - 1];

  return (
    <>
      {/* Top Bar */}
      <header
        className={`w-full z-30 ${
          isPresentation ? 'px-6 pt-3 pb-1' : 'px-4 sm:px-8 pt-4 pb-2'
        } max-w-[1400px] mx-auto`}
      >
        <div className="rounded-2xl bg-white/95 border border-[#A9DDF5] px-4 py-2.5 storybook-shadow flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                playClickSound(soundEnabled);
                onGoHome();
              }}
              title="Beranda (Halaman Pembuka)"
              className="tactile-button px-3 py-2 rounded-xl bg-[#FFF3DF] hover:bg-[#ffe5bc] text-[#594438] text-sm font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Home className="w-4 h-4 text-[#D97724]" />
              <span className="hidden sm:inline">Beranda</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playClickSound(soundEnabled);
                onGoMenu();
              }}
              title="Menu Utama"
              className="tactile-button px-3 py-2 rounded-xl bg-[#E1F3FF] hover:bg-[#cae9ff] text-[#3D2D24] text-sm font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <LayoutGrid className="w-4 h-4 text-[#0284C7]" />
              <span>Menu Utama</span>
            </button>

            <span className="hidden md:inline-block text-sm font-bold text-[#594438] pl-2 truncate max-w-[280px]">
              {currentInfo?.title}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {!isPresentation && (
              <button
                type="button"
                onClick={() => {
                  playClickSound(soundEnabled);
                  onOpenAssets();
                }}
                className="tactile-button px-3 py-2 rounded-xl bg-[#FFF3DF] text-[#594438] text-sm font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <ImagePlus className="w-4 h-4 text-[#D97724]" />
                <span className="hidden lg:inline">Gambar PPT</span>
              </button>
            )}

            <AudioControl soundEnabled={soundEnabled} onToggleSound={onToggleSound} compact />

            <button
              type="button"
              onClick={() => {
                playClickSound(soundEnabled);
                onTogglePresentation();
              }}
              className={`tactile-button px-3.5 py-2 rounded-xl text-sm font-semibold flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                isPresentation
                  ? 'bg-[#DC2626] hover:bg-[#b91c1c] text-white'
                  : 'bg-[#594438] hover:bg-[#3D2D24] text-white'
              }`}
            >
              {isPresentation ? (
                <>
                  <X className="w-4 h-4" />
                  <span>Keluar Presentasi</span>
                </>
              ) : (
                <>
                  <Presentation className="w-4 h-4 text-[#FFB66D]" />
                  <span className="hidden sm:inline">Mode Presentasi</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Bottom Navigation & Progress Bar */}
      <footer
        className={`w-full z-30 ${
          isPresentation ? 'px-6 pb-3 pt-1' : 'px-4 sm:px-8 pb-4 pt-2'
        } max-w-[1400px] mx-auto`}
      >
        <div className="rounded-2xl bg-white/95 border border-[#A9DDF5] px-4 py-3 storybook-shadow flex flex-col gap-2.5">
          {/* Progress Bar */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-2.5 rounded-full bg-[#E1F3FF] overflow-hidden">
              <div
                className="h-full bg-[#FFB66D] transition-all duration-300 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="text-xs font-bold text-[#7D6455] tabular-nums whitespace-nowrap">
              {progressPercent}%
            </span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                playClickSound(soundEnabled);
                onPrev();
              }}
              disabled={currentSlide <= 1}
              className="tactile-button px-4 sm:px-5 py-2.5 rounded-xl bg-[#E1F3FF] hover:bg-[#c8e7fd] disabled:opacity-45 disabled:cursor-not-allowed text-[#3D2D24] font-display font-bold text-sm sm:text-base flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="w-5 h-5" />
              <span>Sebelumnya</span>
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  playClickSound(soundEnabled);
                  setSlidePickerOpen((v) => !v);
                }}
                className="px-4 py-2 rounded-xl bg-[#FFF3DF] hover:bg-[#ffe4b8] border border-[#FFB66D]/60 text-[#594438] font-display font-bold text-sm sm:text-base tabular-nums cursor-pointer whitespace-nowrap"
              >
                Halaman {currentSlide} dari {totalSlides}
              </button>

              {slidePickerOpen && (
                <div className="absolute bottom-14 left-1/2 -translate-x-1/2 w-72 sm:w-80 max-h-80 overflow-y-auto rounded-2xl bg-white border-2 border-[#A9DDF5] p-2 storybook-shadow z-50">
                  <div className="px-3 py-1.5 text-xs font-bold text-[#7D6455] border-b border-[#594438]/10 mb-1">
                    Pilih Halaman Pembelajaran
                  </div>
                  {SLIDES.map((s) => (
                    <button
                      key={s.number}
                      type="button"
                      onClick={() => {
                        playClickSound(soundEnabled);
                        onGoToSlide(s.number);
                        setSlidePickerOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-sm flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                        s.number === currentSlide
                          ? 'bg-[#FFB66D] text-[#3D2D24] font-bold'
                          : 'hover:bg-[#E1F3FF] text-[#594438]'
                      }`}
                    >
                      <span className="truncate">
                        {s.number}. {s.shortTitle}
                      </span>
                      <span className="text-xs opacity-75 shrink-0">{s.sectionLabel}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                playClickSound(soundEnabled);
                onNext();
              }}
              disabled={currentSlide >= totalSlides}
              className="tactile-button px-4 sm:px-5 py-2.5 rounded-xl bg-[#FFB66D] hover:bg-[#fca652] disabled:opacity-45 disabled:cursor-not-allowed text-[#3D2D24] font-display font-bold text-sm sm:text-base flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <span>Berikutnya</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
};
