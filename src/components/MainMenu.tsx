import React from 'react';
import {
  Award,
  BookOpen,
  BookText,
  CheckCircle2,
  CheckSquare,
  HeartHandshake,
  Home,
  ImagePlus,
  ListChecks,
  MessageCircleQuestion,
  Mic,
  Palette,
  Play,
  Presentation,
  Search,
  Smile,
  Sparkles,
  Target,
  ArrowLeft,
} from 'lucide-react';
import { MAIN_MENU_ITEMS, MainMenuItem, SLIDES } from '../data/lessonData';
import { StoredImageMap } from '../utils/imageStore';
import { AudioControl } from './AudioControl';
import { playClickSound } from '../utils/audio';

interface MainMenuProps {
  visitedSlides: number[];
  images: StoredImageMap;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onSelectSlide: (slideNumber: number) => void;
  onBackToWelcome: () => void;
  onOpenAssets: () => void;
  onEnterPresentation: () => void;
}

const ICON_MAP: Record<MainMenuItem['iconName'], React.FC<{ className?: string }>> = {
  Home,
  Smile,
  Target,
  BookOpen,
  Search,
  ListChecks,
  Palette,
  BookText,
  MessageCircleQuestion,
  CheckSquare,
  Mic,
  Award,
  HeartHandshake,
  Sparkles,
};

export const MainMenu: React.FC<MainMenuProps> = ({
  visitedSlides,
  images,
  soundEnabled,
  onToggleSound,
  onSelectSlide,
  onBackToWelcome,
  onOpenAssets,
  onEnterPresentation,
}) => {
  const uploadedCount = Object.keys(images).length;
  const completedCount = visitedSlides.length;

  return (
    <div className="relative z-10 min-h-screen px-4 sm:px-8 lg:px-12 py-6 max-w-[1360px] mx-auto flex flex-col gap-6">
      {/* Header Bar */}
      <header className="rounded-3xl bg-white/95 border-2 border-[#A9DDF5] px-5 py-4 storybook-shadow flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              playClickSound(soundEnabled);
              onBackToWelcome();
            }}
            className="tactile-button px-3.5 py-2 rounded-xl bg-[#FFF3DF] hover:bg-[#ffe5bc] text-[#594438] font-semibold text-sm flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Sampul</span>
          </button>
          <div>
            <h1 className="font-display font-extrabold text-xl md:text-2xl text-[#594438]">
              Menu Utama Pembelajaran
            </h1>
            <p className="text-xs md:text-sm text-[#7D6455]">
              CAT ADVENTURE · {completedCount} dari {SLIDES.length} halaman dibuka
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              playClickSound(soundEnabled);
              onOpenAssets();
            }}
            className="tactile-button px-4 py-2 rounded-xl bg-[#FFF3DF] text-[#594438] border border-[#FFB66D]/60 font-semibold text-sm flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <ImagePlus className="w-4 h-4 text-[#D97724]" />
            <span>{uploadedCount > 0 ? `Gambar PPT (${uploadedCount})` : 'Gambar PPT'}</span>
          </button>

          <AudioControl soundEnabled={soundEnabled} onToggleSound={onToggleSound} compact />

          <button
            type="button"
            onClick={() => {
              playClickSound(soundEnabled);
              onEnterPresentation();
            }}
            className="tactile-button px-4 py-2 rounded-xl bg-[#594438] hover:bg-[#3D2D24] text-white font-semibold text-sm flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <Presentation className="w-4 h-4 text-[#FFB66D]" />
            <span>Mode Presentasi</span>
          </button>
        </div>
      </header>

      {/* Progress Banner & Quick Start */}
      <section className="rounded-3xl bg-white/95 border-2 border-[#A9DDF5] p-5 md:p-6 storybook-shadow flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-[#7D6455]">
            Bahasa Indonesia Kelas I SD · Mengenal Ciri-Ciri Kucing Peliharaanku
          </p>
          <h2 className="font-display font-bold text-xl md:text-2xl text-[#594438]">
            Pilih Bagian Pembelajaran atau Mulai Berurutan
          </h2>
          <div className="w-full max-w-md h-3 rounded-full bg-[#E1F3FF] overflow-hidden border border-[#A9DDF5]">
            <div
              className="h-full bg-[#FFB66D] transition-all duration-300 rounded-full"
              style={{ width: `${Math.round((completedCount / SLIDES.length) * 100)}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            playClickSound(soundEnabled);
            onSelectSlide(1);
          }}
          className="tactile-button px-6 py-3.5 rounded-2xl bg-[#FFB66D] hover:bg-[#fca652] text-[#3D2D24] font-display font-extrabold text-base flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap shrink-0"
        >
          <Play className="w-5 h-5 fill-[#3D2D24]" />
          <span>Mulai dari Halaman 1</span>
        </button>
      </section>

      {/* 14 Menu Cards Grid */}
      <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-8">
        {MAIN_MENU_ITEMS.map((item) => {
          const IconComponent = ICON_MAP[item.iconName];
          const isVisited = visitedSlides.includes(item.slideNumber);
          const isSecondaryVisited =
            item.secondarySlideNumber !== undefined &&
            visitedSlides.includes(item.secondarySlideNumber);

          return (
            <div
              key={item.id}
              className="group rounded-3xl bg-white border-2 border-[#A9DDF5] p-4 storybook-shadow flex flex-col justify-between gap-3 transition-transform duration-150 hover:-translate-y-1"
            >
              <button
                type="button"
                onClick={() => {
                  playClickSound(soundEnabled);
                  onSelectSlide(item.slideNumber);
                }}
                className="text-left flex flex-col gap-3 cursor-pointer focus:outline-none"
              >
                <div className="flex items-start justify-between gap-2">
                  <div
                    className={`w-12 h-12 rounded-2xl ${item.accentBg} border border-[#594438]/10 flex items-center justify-center text-[#594438] group-hover:scale-105 transition-transform`}
                  >
                    <IconComponent className="w-6 h-6 text-[#D97724]" />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#7D6455] tabular-nums">
                    <span>Menu {item.id}</span>
                    {(isVisited || isSecondaryVisited) && (
                      <CheckCircle2
                        className="w-4 h-4 text-[#059669]"
                        aria-label="Sudah dibuka"
                      />
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="font-display font-bold text-lg text-[#594438] leading-snug group-hover:text-[#D97724] transition-colors">
                    {item.label}
                  </h3>
                  <p className="text-sm text-[#7D6455] mt-1 leading-snug">{item.subtitle}</p>
                </div>
              </button>

              <div className="pt-2 border-t border-[#594438]/10 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playClickSound(soundEnabled);
                    onSelectSlide(item.slideNumber);
                  }}
                  className="text-xs font-bold text-[#0284C7] hover:text-[#0369A1] cursor-pointer whitespace-nowrap"
                >
                  Buka Halaman {item.slideNumber}
                </button>

                {item.secondarySlideNumber && (
                  <button
                    type="button"
                    onClick={() => {
                      playClickSound(soundEnabled);
                      onSelectSlide(item.secondarySlideNumber!);
                    }}
                    className="text-xs font-bold text-[#D97724] hover:text-[#B45309] cursor-pointer whitespace-nowrap"
                  >
                    {item.secondaryLabel}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </main>
    </div>
  );
};
