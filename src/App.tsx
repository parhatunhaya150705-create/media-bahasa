/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { PptImageSlotId, SLIDES } from './data/lessonData';
import {
  StoredImageMap,
  clearAllPptImages,
  loadAllPptImages,
  readFileAsDataUrl,
  removePptImage,
  savePptImage,
} from './utils/imageStore';
import { GardenDecorations } from './components/GardenDecorations';
import { WelcomeScreen } from './components/WelcomeScreen';
import { MainMenu } from './components/MainMenu';
import { NavigationBar } from './components/NavigationBar';
import { LearningSlide } from './components/LearningSlide';
import { PresentationMode } from './components/PresentationMode';
import { GuideModal } from './components/GuideModal';
import { AssetManagerModal } from './components/AssetManagerModal';
import { stopNarration } from './utils/audio';

type AppViewMode = 'welcome' | 'menu' | 'learning';

const PROGRESS_STORAGE_KEY = 'cat_adventure_progress_v1';

export default function App() {
  const [viewMode, setViewMode] = useState<AppViewMode>('welcome');
  const [currentSlide, setCurrentSlide] = useState<number>(1);
  const [visitedSlides, setVisitedSlides] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as number[]) : [1];
    } catch {
      return [1];
    }
  });
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [isPresentation, setIsPresentation] = useState<boolean>(false);
  const [guideOpen, setGuideOpen] = useState<boolean>(false);
  const [assetsOpen, setAssetsOpen] = useState<boolean>(false);
  const [images, setImages] = useState<StoredImageMap>({});

  // Load persisted PPT images from IndexedDB
  useEffect(() => {
    void loadAllPptImages().then((loaded) => {
      setImages(loaded);
    });
  }, []);

  // Track visited slides
  const markSlideVisited = useCallback((slide: number) => {
    setVisitedSlides((prev) => {
      if (prev.includes(slide)) return prev;
      const next = [...prev, slide];
      try {
        localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const goToSlide = useCallback(
    (slide: number) => {
      stopNarration();
      const clamped = Math.max(1, Math.min(SLIDES.length, slide));
      setCurrentSlide(clamped);
      setViewMode('learning');
      markSlideVisited(clamped);
    },
    [markSlideVisited]
  );

  const handleUploadImage = useCallback(async (slotId: PptImageSlotId, file: File) => {
    try {
      const dataUrl = await readFileAsDataUrl(file);
      setImages((prev) => ({ ...prev, [slotId]: dataUrl }));
      await savePptImage(slotId, dataUrl);
    } catch {
      // Ignore failed reads
    }
  }, []);

  const handleRemoveImage = useCallback(async (slotId: PptImageSlotId) => {
    setImages((prev) => {
      const next = { ...prev };
      delete next[slotId];
      return next;
    });
    await removePptImage(slotId);
  }, []);

  const handleClearAllImages = useCallback(async () => {
    setImages({});
    await clearAllPptImages();
  }, []);

  const enterPresentation = useCallback(() => {
    if (viewMode !== 'learning') {
      setViewMode('learning');
      markSlideVisited(currentSlide);
    }
    setIsPresentation(true);
    try {
      if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
        void document.documentElement.requestFullscreen().catch(() => {
          // Fullscreen might be restricted inside iframe; layout still switches to 16:9 presentation mode
        });
      }
    } catch {
      // Ignore fullscreen API restriction
    }
  }, [viewMode, currentSlide, markSlideVisited]);

  const exitPresentation = useCallback(() => {
    setIsPresentation(false);
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        void document.exitFullscreen().catch(() => {});
      }
    } catch {
      // Ignore
    }
  }, []);

  const handleRestartLesson = useCallback(() => {
    stopNarration();
    setCurrentSlide(1);
    setViewMode('learning');
    markSlideVisited(1);
  }, [markSlideVisited]);

  const currentSlideVariant = SLIDES[currentSlide - 1]?.bgVariant || 'storybook';
  const decorationVariant =
    isPresentation || viewMode === 'learning'
      ? currentSlideVariant
      : viewMode === 'welcome'
      ? 'playground'
      : 'classroom';

  return (
    <div className="min-h-screen relative flex flex-col">
      <GardenDecorations variant={decorationVariant} />

      {isPresentation ? (
        <PresentationMode
          currentSlide={currentSlide}
          images={images}
          soundEnabled={soundEnabled}
          onToggleSound={() => setSoundEnabled((s) => !s)}
          onPrev={() => goToSlide(currentSlide - 1)}
          onNext={() => goToSlide(currentSlide + 1)}
          onGoToSlide={goToSlide}
          onGoHome={() => {
            stopNarration();
            setViewMode('welcome');
          }}
          onGoMenu={() => {
            stopNarration();
            setViewMode('menu');
          }}
          onExitPresentation={exitPresentation}
          onOpenAssets={() => setAssetsOpen(true)}
          onUploadImage={handleUploadImage}
          onRemoveImage={handleRemoveImage}
          onRestartLesson={handleRestartLesson}
        />
      ) : viewMode === 'welcome' ? (
        <WelcomeScreen
          images={images}
          soundEnabled={soundEnabled}
          onToggleSound={() => setSoundEnabled((s) => !s)}
          onStartLearning={() => {
            stopNarration();
            setViewMode('menu');
          }}
          onOpenGuide={() => setGuideOpen(true)}
          onOpenAssets={() => setAssetsOpen(true)}
          onEnterPresentation={enterPresentation}
          onUploadImage={handleUploadImage}
          onRemoveImage={handleRemoveImage}
        />
      ) : viewMode === 'menu' ? (
        <MainMenu
          visitedSlides={visitedSlides}
          images={images}
          soundEnabled={soundEnabled}
          onToggleSound={() => setSoundEnabled((s) => !s)}
          onSelectSlide={goToSlide}
          onBackToWelcome={() => {
            stopNarration();
            setViewMode('welcome');
          }}
          onOpenAssets={() => setAssetsOpen(true)}
          onEnterPresentation={enterPresentation}
        />
      ) : (
        <div className="relative z-10 min-h-screen flex flex-col justify-between">
          <NavigationBar
            currentSlide={currentSlide}
            totalSlides={SLIDES.length}
            soundEnabled={soundEnabled}
            isPresentation={false}
            onToggleSound={() => setSoundEnabled((s) => !s)}
            onPrev={() => goToSlide(currentSlide - 1)}
            onNext={() => goToSlide(currentSlide + 1)}
            onGoToSlide={goToSlide}
            onGoHome={() => {
              stopNarration();
              setViewMode('welcome');
            }}
            onGoMenu={() => {
              stopNarration();
              setViewMode('menu');
            }}
            onTogglePresentation={enterPresentation}
            onOpenAssets={() => setAssetsOpen(true)}
          />

          <main className="flex-1 flex flex-col justify-center py-2">
            <LearningSlide
              slideNumber={currentSlide}
              images={images}
              soundEnabled={soundEnabled}
              isPresentation={false}
              onUploadImage={handleUploadImage}
              onRemoveImage={handleRemoveImage}
              onGoToSlide={goToSlide}
              onGoHome={() => {
                stopNarration();
                setViewMode('welcome');
              }}
              onRestartLesson={handleRestartLesson}
            />
          </main>
        </div>
      )}

      <GuideModal
        isOpen={guideOpen}
        onClose={() => setGuideOpen(false)}
        onOpenAssets={() => setAssetsOpen(true)}
      />

      <AssetManagerModal
        isOpen={assetsOpen}
        images={images}
        onClose={() => setAssetsOpen(false)}
        onUploadImage={handleUploadImage}
        onRemoveImage={handleRemoveImage}
        onClearAll={handleClearAllImages}
      />
    </div>
  );
}
