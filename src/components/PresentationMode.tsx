import React, { useEffect } from 'react';
import { PptImageSlotId, SLIDES } from '../data/lessonData';
import { StoredImageMap } from '../utils/imageStore';
import { NavigationBar } from './NavigationBar';
import { LearningSlide } from './LearningSlide';

interface PresentationModeProps {
  currentSlide: number;
  images: StoredImageMap;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onPrev: () => void;
  onNext: () => void;
  onGoToSlide: (slide: number) => void;
  onGoHome: () => void;
  onGoMenu: () => void;
  onExitPresentation: () => void;
  onOpenAssets: () => void;
  onUploadImage: (slotId: PptImageSlotId, file: File) => void;
  onRemoveImage: (slotId: PptImageSlotId) => void;
  onRestartLesson: () => void;
}

export const PresentationMode: React.FC<PresentationModeProps> = ({
  currentSlide,
  images,
  soundEnabled,
  onToggleSound,
  onPrev,
  onNext,
  onGoToSlide,
  onGoHome,
  onGoMenu,
  onExitPresentation,
  onOpenAssets,
  onUploadImage,
  onRemoveImage,
  onRestartLesson,
}) => {
  // Sync exit if user presses Escape in browser fullscreen
  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        // Keep presentation view active unless user explicitly clicks Keluar Presentasi,
        // so projector simulation still works cleanly even if Esc exited browser fullscreen.
      }
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col justify-between bg-transparent">
      <div className="w-full flex-1 flex flex-col justify-between max-w-[1440px] mx-auto">
        <NavigationBar
          currentSlide={currentSlide}
          totalSlides={SLIDES.length}
          soundEnabled={soundEnabled}
          isPresentation={true}
          onToggleSound={onToggleSound}
          onPrev={onPrev}
          onNext={onNext}
          onGoToSlide={onGoToSlide}
          onGoHome={() => {
            onExitPresentation();
            onGoHome();
          }}
          onGoMenu={() => {
            onExitPresentation();
            onGoMenu();
          }}
          onTogglePresentation={onExitPresentation}
          onOpenAssets={onOpenAssets}
        />

        {/* 16:9 Teaching Stage Frame */}
        <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-2">
          <div className="w-full max-w-[1360px] min-h-[540px] lg:aspect-video rounded-[32px] bg-white/65 border-2 border-[#A9DDF5] p-4 sm:p-6 md:p-8 storybook-shadow flex flex-col justify-center overflow-y-auto">
            <LearningSlide
              slideNumber={currentSlide}
              images={images}
              soundEnabled={soundEnabled}
              isPresentation={true}
              onUploadImage={onUploadImage}
              onRemoveImage={onRemoveImage}
              onGoToSlide={onGoToSlide}
              onGoHome={() => {
                onExitPresentation();
                onGoHome();
              }}
              onRestartLesson={onRestartLesson}
            />
          </div>
        </main>
      </div>
    </div>
  );
};
