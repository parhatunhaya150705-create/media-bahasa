import React from 'react';
import { BookOpen, HelpCircle, ImagePlus, Play, Presentation } from 'lucide-react';
import { PptImageSlotId } from '../data/lessonData';
import { StoredImageMap } from '../utils/imageStore';
import { PptImageFrame } from './PptImageFrame';
import { AudioControl } from './AudioControl';
import { playClickSound } from '../utils/audio';

interface WelcomeScreenProps {
  images: StoredImageMap;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onStartLearning: () => void;
  onOpenGuide: () => void;
  onOpenAssets: () => void;
  onEnterPresentation: () => void;
  onUploadImage: (slotId: PptImageSlotId, file: File) => void;
  onRemoveImage: (slotId: PptImageSlotId) => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  images,
  soundEnabled,
  onToggleSound,
  onStartLearning,
  onOpenGuide,
  onOpenAssets,
  onEnterPresentation,
  onUploadImage,
  onRemoveImage,
}) => {
  const uploadedCount = Object.keys(images).length;

  return (
    <div className="relative z-10 min-h-screen flex flex-col justify-between px-4 sm:px-8 lg:px-12 py-5 max-w-[1360px] mx-auto">
      {/* Clean top bar with 3 zones */}
      <header className="flex flex-wrap items-center justify-between gap-4 py-2">
        <div className="flex items-center gap-3 whitespace-nowrap shrink-0">
          <div className="w-10 h-10 rounded-2xl bg-[#FFB66D] border-2 border-[#594438]/15 flex items-center justify-center text-[#3D2D24] shadow-sm">
            <BookOpen className="w-5 h-5" />
          </div>
          <span className="font-display font-extrabold text-xl md:text-2xl tracking-tight text-[#594438]">
            CAT ADVENTURE
          </span>
        </div>

        <nav className="flex items-center gap-5 text-sm font-semibold text-[#594438]">
          <button
            type="button"
            onClick={() => {
              playClickSound(soundEnabled);
              onOpenGuide();
            }}
            className="hover:text-[#D97724] transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5"
          >
            <HelpCircle className="w-4 h-4" />
            <span>Petunjuk</span>
          </button>
          <button
            type="button"
            onClick={() => {
              playClickSound(soundEnabled);
              onOpenAssets();
            }}
            className="hover:text-[#D97724] transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5"
          >
            <ImagePlus className="w-4 h-4" />
            <span>
              {uploadedCount > 0 ? `Gambar PPT (${uploadedCount})` : 'Gambar PPT'}
            </span>
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <AudioControl soundEnabled={soundEnabled} onToggleSound={onToggleSound} compact />
          <button
            type="button"
            onClick={() => {
              playClickSound(soundEnabled);
              onEnterPresentation();
            }}
            className="tactile-button px-4 py-2 rounded-xl bg-white text-[#594438] border border-[#594438]/15 font-semibold text-sm flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#FFF3DF]"
          >
            <Presentation className="w-4 h-4 text-[#0284C7]" />
            <span>Mode Presentasi</span>
          </button>
        </div>
      </header>

      {/* Main Hero Card */}
      <main className="my-auto py-4 md:py-6">
        <div className="rounded-[32px] bg-white/95 border-2 border-[#A9DDF5] p-6 sm:p-8 lg:p-12 storybook-shadow grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center animate-gentle-pop">
          {/* Left column: Identity & Primary Actions */}
          <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
            <div className="text-sm md:text-base font-semibold text-[#7D6455] flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <span>Bahasa Indonesia</span>
              <span aria-hidden="true">·</span>
              <span>Kelas I SD</span>
              <span aria-hidden="true">·</span>
              <span>Teks Deskripsi Sederhana</span>
            </div>

            <div className="space-y-3">
              <p className="font-display font-extrabold text-lg md:text-xl tracking-wide text-[#D97724]">
                CAT ADVENTURE
              </p>
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] text-[#594438]">
                Mengenal Ciri-Ciri Kucing Peliharaanku
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-[#7D6455] font-medium leading-relaxed max-w-xl mx-auto lg:mx-0">
                Belajar Mengamati, Membaca, dan Menceritakan Kucing.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <button
                type="button"
                onClick={() => {
                  playClickSound(soundEnabled);
                  onStartLearning();
                }}
                className="tactile-button px-8 py-4 rounded-2xl bg-[#FFB66D] hover:bg-[#fca652] text-[#3D2D24] font-display font-extrabold text-lg md:text-xl flex items-center gap-3 cursor-pointer whitespace-nowrap"
              >
                <Play className="w-6 h-6 fill-[#3D2D24]" />
                <span>MULAI BELAJAR</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playClickSound(soundEnabled);
                  onOpenGuide();
                }}
                className="tactile-button px-6 py-4 rounded-2xl bg-[#E1F3FF] hover:bg-[#c9e9ff] text-[#3D2D24] border border-[#A9DDF5] font-display font-bold text-base md:text-lg flex items-center gap-2.5 cursor-pointer whitespace-nowrap"
              >
                <HelpCircle className="w-5 h-5 text-[#0284C7]" />
                <span>PETUNJUK</span>
              </button>
            </div>
          </div>

          {/* Right column: Original PPT Cover Illustration */}
          <div className="lg:col-span-6">
            <PptImageFrame
              slotId="cover_murid_kucing"
              imageUrl={images.cover_murid_kucing}
              onUploadImage={onUploadImage}
              onRemoveImage={onRemoveImage}
              maxHeightClass="max-h-[360px]"
            />
          </div>
        </div>
      </main>

      {/* Clean quiet footer */}
      <footer className="py-2 text-center text-xs md:text-sm text-[#7D6455]">
        Media Pembelajaran Interaktif Bahasa Indonesia Kelas I Sekolah Dasar
      </footer>
    </div>
  );
};
