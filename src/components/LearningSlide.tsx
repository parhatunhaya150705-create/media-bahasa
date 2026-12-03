import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Eye,
  HelpCircle,
  Home,
  MessageCircleQuestion,
  Palette,
  Play,
  RotateCcw,
  Sparkles,
  Target,
  Volume2,
} from 'lucide-react';
import {
  APERSEPSI_QUESTIONS,
  CAT_COLORS,
  CAT_TRAITS,
  CLOSING_TEXT,
  CONCLUSION_POINTS,
  DESCRIPTIVE_TEXT_DEFINITION,
  DESCRIPTIVE_TEXT_EXAMPLE_LINES,
  GREETING_TEXT,
  LEARNING_OBJECTIVE_TEXT,
  PptImageSlotId,
  READING_COMPREHENSION_QUESTIONS,
  SLIDES,
} from '../data/lessonData';
import { StoredImageMap } from '../utils/imageStore';
import { PptImageFrame } from './PptImageFrame';
import { StudyGoalIllustration } from './CartoonIllustrations';
import { ObservationActivity } from './ObservationActivity';
import { ReadingActivity } from './ReadingActivity';
import { QuizActivity } from './QuizActivity';
import { DescriptionActivity } from './DescriptionActivity';
import { ReflectionActivity } from './ReflectionActivity';
import { playClickSound, playCorrectSound, speakIndonesian } from '../utils/audio';

interface LearningSlideProps {
  slideNumber: number;
  images: StoredImageMap;
  soundEnabled: boolean;
  isPresentation: boolean;
  onUploadImage: (slotId: PptImageSlotId, file: File) => void;
  onRemoveImage: (slotId: PptImageSlotId) => void;
  onGoToSlide: (slide: number) => void;
  onGoHome: () => void;
  onRestartLesson: () => void;
}

export const LearningSlide: React.FC<LearningSlideProps> = ({
  slideNumber,
  images,
  soundEnabled,
  isPresentation,
  onUploadImage,
  onRemoveImage,
  onGoToSlide,
  onGoHome,
  onRestartLesson,
}) => {
  // Slide 2 state
  const [showGreetingQuestion, setShowGreetingQuestion] = useState<boolean>(false);

  // Slide 3 state
  const [apersepsiIndex, setApersepsiIndex] = useState<number>(0);
  const [showAllApersepsi, setShowAllApersepsi] = useState<boolean>(false);

  // Slide 4 state
  const [activeGoalStep, setActiveGoalStep] = useState<number>(0);

  // Slide 5 state
  const [showExampleBook, setShowExampleBook] = useState<boolean>(true);

  // Slide 7 state
  const [activeTraitIndex, setActiveTraitIndex] = useState<number | null>(0);
  const [exploredTraits, setExploredTraits] = useState<number[]>([0]);

  // Slide 8 state
  const [selectedColorId, setSelectedColorId] = useState<string>('putih');

  // Slide 10 state
  const [comprehensionIndex, setComprehensionIndex] = useState<number>(0);
  const [showAllComprehension, setShowAllComprehension] = useState<boolean>(false);
  const [revealedAnswers, setRevealedAnswers] = useState<number[]>([]);

  // Slide 13 state
  const [checkedConclusions, setCheckedConclusions] = useState<number[]>([0]);

  const slideMeta = SLIDES[slideNumber - 1];

  const renderSlideHeader = () => {
    if (slideNumber === 1) return null;
    return (
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs md:text-sm font-bold text-[#7D6455]">
            Halaman {slideNumber} · {slideMeta?.sectionLabel}
          </p>
          <h2
            className={`font-display font-extrabold text-[#594438] ${
              isPresentation ? 'text-3xl md:text-4xl' : 'text-2xl md:text-3xl'
            }`}
          >
            {slideMeta?.title}
          </h2>
        </div>
      </div>
    );
  };

  const renderContent = () => {
    switch (slideNumber) {
      // HALAMAN 1 – COVER
      case 1:
        return (
          <div className="rounded-[28px] bg-white border-2 border-[#A9DDF5] p-6 md:p-10 storybook-shadow grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-gentle-pop">
            <div className="lg:col-span-6 space-y-5 text-center lg:text-left">
              <p className="font-display font-bold text-base md:text-lg text-[#D97724]">
                Bahasa Indonesia – Kelas I SD.
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.75rem] leading-tight text-[#594438]">
                Mengenal Ciri-Ciri Kucing Peliharaanku.
              </h2>
              <p className="text-base md:text-xl text-[#7D6455] font-medium">
                Belajar Mengamati, Membaca, dan Menceritakan Kucing.
              </p>
              <div className="pt-2 flex justify-center lg:justify-start">
                <button
                  type="button"
                  onClick={() => {
                    playClickSound(soundEnabled);
                    onGoToSlide(2);
                  }}
                  className="tactile-button px-8 py-4 rounded-2xl bg-[#FFB66D] hover:bg-[#fca652] text-[#3D2D24] font-display font-extrabold text-lg md:text-xl flex items-center gap-3 cursor-pointer"
                >
                  <Play className="w-6 h-6 fill-[#3D2D24]" />
                  <span>Mulai Belajar</span>
                </button>
              </div>
            </div>
            <div className="lg:col-span-6">
              <PptImageFrame
                slotId="cover_murid_kucing"
                imageUrl={images.cover_murid_kucing}
                onUploadImage={onUploadImage}
                onRemoveImage={onRemoveImage}
                maxHeightClass="max-h-[360px]"
                hideUploadControls={isPresentation}
              />
            </div>
          </div>
        );

      // HALAMAN 2 – SAPAAN DAN PENGANTAR
      case 2: {
        const introPart =
          'Halo, anak-anak! Hari ini kita akan belajar mengenal salah satu hewan yang sering kita jumpai.';
        const questionPart = 'Kalian tahu hewan apa?';
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center animate-gentle-pop">
            <div className="lg:col-span-6">
              <PptImageFrame
                slotId="kucing_sapaan"
                imageUrl={images.kucing_sapaan}
                onUploadImage={onUploadImage}
                onRemoveImage={onRemoveImage}
                maxHeightClass="max-h-[360px]"
                hideUploadControls={isPresentation}
              />
            </div>
            <div className="lg:col-span-6 rounded-3xl bg-white border-2 border-[#A9DDF5] p-6 md:p-8 storybook-shadow space-y-5">
              <p className="font-display font-bold text-xl sm:text-2xl md:text-[1.75rem] leading-relaxed text-[#594438]">
                &ldquo;{introPart}{' '}
                {showGreetingQuestion && (
                  <span className="inline-block px-2 py-0.5 rounded-xl bg-[#FFB66D]/45 text-[#3D2D24] animate-gentle-pop">
                    {questionPart}
                  </span>
                )}
                &rdquo;
              </p>

              {!showGreetingQuestion && (
                <p className="text-sm text-[#7D6455]">
                  Klik tombol di bawah untuk memunculkan pertanyaan pemantik kepada murid.
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    playClickSound(soundEnabled);
                    setShowGreetingQuestion((v) => !v);
                  }}
                  className="tactile-button px-5 py-3 rounded-2xl bg-[#FFB66D] hover:bg-[#fca652] text-[#3D2D24] font-display font-extrabold text-base flex items-center gap-2 cursor-pointer"
                >
                  <HelpCircle className="w-5 h-5" />
                  <span>
                    {showGreetingQuestion ? 'Sembunyikan Pertanyaan' : 'Tampilkan Pertanyaan'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => speakIndonesian(GREETING_TEXT, true)}
                  className="tactile-button px-5 py-3 rounded-2xl bg-[#E1F3FF] hover:bg-[#cae9ff] text-[#3D2D24] border border-[#A9DDF5] font-display font-bold text-base flex items-center gap-2 cursor-pointer"
                >
                  <Volume2 className="w-5 h-5 text-[#0284C7]" />
                  <span>Bacakan Sapaan</span>
                </button>
              </div>
            </div>
          </div>
        );
      }

      // HALAMAN 3 – APERSEPSI
      case 3: {
        const visibleQuestions = showAllApersepsi
          ? APERSEPSI_QUESTIONS.map((q, idx) => ({ q, idx }))
          : [{ q: APERSEPSI_QUESTIONS[apersepsiIndex], idx: apersepsiIndex }];

        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center animate-gentle-pop">
            <div className="lg:col-span-5">
              <PptImageFrame
                slotId="kucing_apersepsi"
                imageUrl={images.kucing_apersepsi}
                onUploadImage={onUploadImage}
                onRemoveImage={onRemoveImage}
                maxHeightClass="max-h-[360px]"
                hideUploadControls={isPresentation}
              />
            </div>

            <div className="lg:col-span-7 rounded-3xl bg-white border-2 border-[#A9DDF5] p-6 md:p-8 storybook-shadow space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-bold text-[#7D6455] flex items-center gap-2">
                  <MessageCircleQuestion className="w-5 h-5 text-[#D97724]" />
                  <span>Pertanyaan Pemantik Diskusi Lisan</span>
                </p>

                <button
                  type="button"
                  onClick={() => {
                    playClickSound(soundEnabled);
                    setShowAllApersepsi((v) => !v);
                  }}
                  className="tactile-button px-4 py-2 rounded-xl bg-[#E1F3FF] text-[#3D2D24] font-bold text-xs md:text-sm flex items-center gap-1.5 cursor-pointer"
                >
                  <Eye className="w-4 h-4 text-[#0284C7]" />
                  <span>
                    {showAllApersepsi ? 'Tampilkan Satu per Satu' : 'Tampilkan Semua Pertanyaan'}
                  </span>
                </button>
              </div>

              <div className="space-y-3">
                {visibleQuestions.map(({ q, idx }) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-[#FFF3DF] border border-[#FFB66D] p-5 flex items-center justify-between gap-4 animate-gentle-pop"
                  >
                    <p className="font-display font-extrabold text-xl md:text-2xl text-[#594438]">
                      {idx + 1}. {q}
                    </p>
                    <button
                      type="button"
                      onClick={() => speakIndonesian(q, true)}
                      title="Bacakan pertanyaan"
                      className="p-2.5 rounded-xl bg-white border border-[#594438]/15 text-[#D97724] hover:bg-[#E1F3FF] cursor-pointer shrink-0"
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
              </div>

              {!showAllApersepsi && (
                <div className="flex items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    disabled={apersepsiIndex <= 0}
                    onClick={() => {
                      playClickSound(soundEnabled);
                      setApersepsiIndex((i) => Math.max(0, i - 1));
                    }}
                    className="tactile-button px-5 py-2.5 rounded-xl bg-[#E1F3FF] disabled:opacity-45 text-[#3D2D24] font-bold text-sm md:text-base cursor-pointer disabled:cursor-not-allowed"
                  >
                    Pertanyaan Sebelumnya
                  </button>

                  <span className="text-sm font-bold text-[#7D6455] tabular-nums">
                    {apersepsiIndex + 1} / {APERSEPSI_QUESTIONS.length}
                  </span>

                  <button
                    type="button"
                    disabled={apersepsiIndex >= APERSEPSI_QUESTIONS.length - 1}
                    onClick={() => {
                      playClickSound(soundEnabled);
                      setApersepsiIndex((i) =>
                        Math.min(APERSEPSI_QUESTIONS.length - 1, i + 1)
                      );
                    }}
                    className="tactile-button px-5 py-2.5 rounded-xl bg-[#FFB66D] disabled:opacity-45 text-[#3D2D24] font-bold text-sm md:text-base cursor-pointer disabled:cursor-not-allowed"
                  >
                    Pertanyaan Berikutnya
                  </button>
                </div>
              )}
            </div>
          </div>
        );
      }

      // HALAMAN 4 – TUJUAN PEMBELAJARAN
      case 4: {
        const goalSteps = [
          {
            title: '1. Mengamati Gambar Kucing',
            desc: 'Melihat dengan cermat bagian tubuh, bulu, dan warna kucing.',
          },
          {
            title: '2. Mengenali Ciri-Cirinya',
            desc: 'Mengetahui jumlah kaki, telinga, mata, hidung, dan ekor kucing.',
          },
          {
            title: '3. Menceritakan dengan Kalimat Sederhana',
            desc: 'Menyampaikan ciri-ciri kucing secara lisan dan tertulis.',
          },
        ];

        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center animate-gentle-pop">
            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-white border-2 border-[#A9DDF5] p-4 storybook-shadow">
                <StudyGoalIllustration />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-3xl bg-white border-2 border-[#A9DDF5] p-6 storybook-shadow flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-[#FFF3DF] border border-[#FFB66D] flex items-center justify-center shrink-0">
                    <Target className="w-7 h-7 text-[#D97724]" />
                  </div>
                  <p className="font-display font-extrabold text-xl md:text-2xl leading-relaxed text-[#594438]">
                    &ldquo;{LEARNING_OBJECTIVE_TEXT}&rdquo;
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => speakIndonesian(LEARNING_OBJECTIVE_TEXT, true)}
                  className="tactile-button px-4 py-2.5 rounded-xl bg-[#E1F3FF] text-[#3D2D24] font-bold text-sm flex items-center gap-2 cursor-pointer shrink-0"
                >
                  <Volume2 className="w-4 h-4 text-[#0284C7]" />
                  <span>Bacakan</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {goalSteps.map((step, idx) => {
                  const active = activeGoalStep === idx;
                  return (
                    <button
                      key={step.title}
                      type="button"
                      onClick={() => {
                        playClickSound(soundEnabled);
                        setActiveGoalStep(idx);
                        if (soundEnabled) {
                          speakIndonesian(`${step.title}. ${step.desc}`, true);
                        }
                      }}
                      className={`tactile-button text-left p-4 rounded-2xl border-2 cursor-pointer transition-transform ${
                        active
                          ? 'bg-[#FFB66D] border-[#D97724] text-[#3D2D24] -translate-y-1'
                          : 'bg-white border-[#A9DDF5] text-[#594438] hover:bg-[#E1F3FF]/60'
                      }`}
                    >
                      <p className="font-display font-extrabold text-base md:text-lg">{step.title}</p>
                      <p className="text-xs md:text-sm mt-1.5 opacity-90 leading-relaxed">
                        {step.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        );
      }

      // HALAMAN 5 – MENGENAL TEKS DESKRIPSI
      case 5:
        return (
          <div className="rounded-[28px] bg-[#FFF3DF] border-2 border-[#FFB66D] p-5 md:p-7 storybook-shadow animate-gentle-pop">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left: Cat Example Object Illustration */}
              <div className="lg:col-span-4 flex flex-col justify-center">
                <PptImageFrame
                  slotId="kucing_teks_deskripsi"
                  imageUrl={images.kucing_teks_deskripsi}
                  onUploadImage={onUploadImage}
                  onRemoveImage={onRemoveImage}
                  maxHeightClass="max-h-[280px]"
                  hideUploadControls={isPresentation}
                />
              </div>

              {/* Center Book Page: Definition */}
              <div className="lg:col-span-4 rounded-2xl bg-white border border-[#594438]/12 p-5 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0284C7]">
                    <BookOpen className="w-5 h-5" />
                    <span>Pengertian Teks Deskripsi</span>
                  </div>
                  <p className="font-display font-bold text-lg md:text-xl leading-relaxed text-[#594438]">
                    {DESCRIPTIVE_TEXT_DEFINITION}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => speakIndonesian(DESCRIPTIVE_TEXT_DEFINITION, true)}
                  className="tactile-button self-start px-4 py-2.5 rounded-xl bg-[#E1F3FF] text-[#3D2D24] font-bold text-sm flex items-center gap-2 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4 text-[#0284C7]" />
                  <span>Bacakan Pengertian</span>
                </button>
              </div>

              {/* Right Book Page: Short Cat Example */}
              <div className="lg:col-span-4 rounded-2xl bg-white border border-[#594438]/12 p-5 flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#D97724]">
                      Contoh Singkat Tentang Kucing
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        playClickSound(soundEnabled);
                        setShowExampleBook((v) => !v);
                      }}
                      className="px-3 py-1 rounded-lg bg-[#FFF3DF] text-xs font-bold text-[#594438] cursor-pointer hover:bg-[#FFB66D]/50"
                    >
                      {showExampleBook ? 'Tutup' : 'Buka'}
                    </button>
                  </div>

                  {showExampleBook ? (
                    <div className="space-y-2 pt-1 animate-gentle-pop">
                      {DESCRIPTIVE_TEXT_EXAMPLE_LINES.map((line, i) => (
                        <p
                          key={i}
                          className="p-2.5 rounded-xl bg-[#E1F3FF]/60 font-display font-bold text-base text-[#594438]"
                        >
                          {line}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        playClickSound(soundEnabled);
                        setShowExampleBook(true);
                      }}
                      className="w-full min-h-[140px] rounded-2xl border-2 border-dashed border-[#FFB66D] bg-[#FFF3DF]/60 flex flex-col items-center justify-center gap-2 text-center p-4 cursor-pointer hover:bg-[#FFF3DF]"
                    >
                      <BookOpen className="w-7 h-7 text-[#D97724]" />
                      <span className="font-display font-bold text-sm text-[#594438]">
                        Klik untuk Membuka Contoh Teks Deskripsi
                      </span>
                    </button>
                  )}
                </div>

                {showExampleBook && (
                  <button
                    type="button"
                    onClick={() =>
                      speakIndonesian(DESCRIPTIVE_TEXT_EXAMPLE_LINES.join(' '), true)
                    }
                    className="tactile-button self-start px-4 py-2.5 rounded-xl bg-[#FFB66D] text-[#3D2D24] font-bold text-sm flex items-center gap-2 cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Bacakan Contoh</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        );

      // HALAMAN 6 – MENGAMATI KUCING
      case 6:
        return (
          <ObservationActivity
            images={images}
            soundEnabled={soundEnabled}
            onUploadImage={onUploadImage}
            onRemoveImage={onRemoveImage}
          />
        );

      // HALAMAN 7 – MENGENAL CIRI-CIRI KUCING
      case 7:
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center animate-gentle-pop">
            <div className="lg:col-span-5">
              <PptImageFrame
                slotId="kucing_bagian_tubuh"
                imageUrl={images.kucing_bagian_tubuh}
                onUploadImage={onUploadImage}
                onRemoveImage={onRemoveImage}
                maxHeightClass="max-h-[340px]"
                hideUploadControls={isPresentation}
              />
              {activeTraitIndex !== null && (
                <div className="mt-3 rounded-2xl bg-[#FFF3DF] border border-[#FFB66D] px-4 py-3 text-center font-display font-bold text-lg text-[#594438] animate-gentle-pop">
                  {CAT_TRAITS[activeTraitIndex]}
                </div>
              )}
            </div>

            <div className="lg:col-span-7 space-y-4">
              <p className="text-base md:text-lg text-[#7D6455] font-medium">
                Klik setiap kartu di bawah ini sambil mengamati gambar kucing:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {CAT_TRAITS.map((trait, idx) => {
                  const isActive = activeTraitIndex === idx;
                  const isExplored = exploredTraits.includes(idx);
                  return (
                    <button
                      key={trait}
                      type="button"
                      onClick={() => {
                        playCorrectSound(soundEnabled);
                        setActiveTraitIndex(idx);
                        if (!isExplored) {
                          setExploredTraits((prev) => [...prev, idx]);
                        }
                        if (soundEnabled) {
                          speakIndonesian(trait, true);
                        }
                      }}
                      className={`tactile-button p-5 rounded-3xl border-2 text-left flex flex-col justify-between gap-3 cursor-pointer transition-transform ${
                        isActive
                          ? 'bg-[#FFB66D] border-[#D97724] text-[#3D2D24] scale-[1.02]'
                          : isExplored
                          ? 'bg-[#E1F3FF] border-[#A9DDF5] text-[#594438]'
                          : 'bg-white border-[#A9DDF5] text-[#594438] hover:bg-[#FFF3DF]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold opacity-75 tabular-nums">
                          Ciri {idx + 1}
                        </span>
                        {isExplored ? (
                          <CheckCircle2 className="w-5 h-5 text-[#059669]" />
                        ) : (
                          <Sparkles className="w-5 h-5 text-[#D97724]" />
                        )}
                      </div>
                      <p
                        className={`font-display font-extrabold text-lg md:text-xl leading-snug ${
                          isActive ? 'animate-soft-bounce' : ''
                        }`}
                      >
                        {trait}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        );

      // HALAMAN 8 – WARNA DAN BENTUK KUCING
      case 8: {
        const activeColor =
          CAT_COLORS.find((c) => c.id === selectedColorId) || CAT_COLORS[0];

        return (
          <div className="space-y-4 animate-gentle-pop">
            <div className="rounded-2xl bg-white border border-[#A9DDF5] px-5 py-3.5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Palette className="w-6 h-6 text-[#D97724]" />
                <div>
                  <p className="text-xs font-bold text-[#7D6455]">Warna yang Dipilih</p>
                  <p className="font-display font-extrabold text-xl md:text-2xl text-[#594438]">
                    Kucing Warna {activeColor.name}.
                  </p>
                </div>
              </div>
              <p className="text-sm md:text-base font-medium text-[#7D6455]">
                {activeColor.observationPrompt}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {CAT_COLORS.map((cat) => {
                const isSelected = cat.id === selectedColorId;
                return (
                  <div
                    key={cat.id}
                    onClick={() => {
                      playClickSound(soundEnabled);
                      setSelectedColorId(cat.id);
                      if (soundEnabled) {
                        speakIndonesian(`Kucing warna ${cat.name}`, true);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        playClickSound(soundEnabled);
                        setSelectedColorId(cat.id);
                      }
                    }}
                    className={`rounded-3xl p-3 border-2 transition-all cursor-pointer flex flex-col gap-3 ${
                      isSelected
                        ? 'bg-[#FFB66D]/35 border-[#D97724] storybook-shadow scale-[1.02]'
                        : 'bg-white border-[#A9DDF5] hover:bg-[#E1F3FF]/45'
                    }`}
                  >
                    <PptImageFrame
                      slotId={cat.slotId}
                      imageUrl={images[cat.slotId]}
                      onUploadImage={onUploadImage}
                      onRemoveImage={onRemoveImage}
                      maxHeightClass="max-h-[210px]"
                      hideUploadControls={isPresentation}
                    />

                    <div className="px-2 pb-1 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-5 h-5 rounded-full border-2 shrink-0"
                          style={{
                            backgroundColor: cat.swatchHex,
                            borderColor: cat.swatchBorder,
                          }}
                        />
                        <span className="font-display font-extrabold text-lg md:text-xl text-[#594438]">
                          {cat.name}.
                        </span>
                      </div>
                      {isSelected && (
                        <span className="text-xs font-extrabold text-[#D97724]">Dipilih</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      }

      // HALAMAN 9 – MEMBACA DESKRIPSI SEDERHANA
      case 9:
        return (
          <ReadingActivity
            images={images}
            soundEnabled={soundEnabled}
            onUploadImage={onUploadImage}
            onRemoveImage={onRemoveImage}
          />
        );

      // HALAMAN 10 – MEMAHAMI BACAAN
      case 10: {
        const visibleItems = showAllComprehension
          ? READING_COMPREHENSION_QUESTIONS
          : [READING_COMPREHENSION_QUESTIONS[comprehensionIndex]];

        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center animate-gentle-pop">
            <div className="lg:col-span-4">
              <PptImageFrame
                slotId="kucing_miko_putih"
                imageUrl={images.kucing_miko_putih}
                onUploadImage={onUploadImage}
                onRemoveImage={onRemoveImage}
                maxHeightClass="max-h-[320px]"
                hideUploadControls={isPresentation}
              />
            </div>

            <div className="lg:col-span-8 rounded-3xl bg-white border-2 border-[#A9DDF5] p-6 md:p-7 storybook-shadow space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#594438]/10">
                <p className="text-sm md:text-base font-bold text-[#7D6455]">
                  Jawab pertanyaan berikut bersama murid berdasarkan bacaan tentang Miko:
                </p>

                <button
                  type="button"
                  onClick={() => {
                    playClickSound(soundEnabled);
                    setShowAllComprehension((v) => !v);
                  }}
                  className="tactile-button px-4 py-2 rounded-xl bg-[#E1F3FF] text-[#3D2D24] font-bold text-xs md:text-sm flex items-center gap-1.5 cursor-pointer"
                >
                  <Eye className="w-4 h-4 text-[#0284C7]" />
                  <span>
                    {showAllComprehension
                      ? 'Tampilkan Satu per Satu'
                      : 'Tampilkan Semua Pertanyaan'}
                  </span>
                </button>
              </div>

              <div className="space-y-4">
                {visibleItems.map((item) => {
                  const isAnswerShown = revealedAnswers.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      className="rounded-2xl bg-[#FFF3DF] border border-[#FFB66D] p-5 space-y-3 animate-gentle-pop"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h3 className="font-display font-extrabold text-xl md:text-2xl text-[#594438]">
                          {item.id}. {item.question}
                        </h3>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => speakIndonesian(item.question, true)}
                            className="p-2.5 rounded-xl bg-white border border-[#594438]/15 text-[#D97724] hover:bg-[#E1F3FF] cursor-pointer"
                            title="Bacakan pertanyaan"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              playClickSound(soundEnabled);
                              setRevealedAnswers((prev) =>
                                prev.includes(item.id)
                                  ? prev.filter((id) => id !== item.id)
                                  : [...prev, item.id]
                              );
                            }}
                            className="tactile-button px-4 py-2 rounded-xl bg-white border border-[#A9DDF5] text-[#594438] font-bold text-sm cursor-pointer"
                          >
                            {isAnswerShown ? 'Tutup Jawaban' : 'Lihat Jawaban'}
                          </button>
                        </div>
                      </div>

                      {isAnswerShown && (
                        <div className="rounded-xl bg-white border border-emerald-300 px-4 py-3 text-emerald-900 font-display font-bold text-lg animate-gentle-pop flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                          <span>Jawaban: {item.sampleAnswer}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {!showAllComprehension && (
                <div className="flex items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    disabled={comprehensionIndex <= 0}
                    onClick={() => {
                      playClickSound(soundEnabled);
                      setComprehensionIndex((i) => Math.max(0, i - 1));
                    }}
                    className="tactile-button px-5 py-2.5 rounded-xl bg-[#E1F3FF] disabled:opacity-45 text-[#3D2D24] font-bold text-sm md:text-base cursor-pointer disabled:cursor-not-allowed"
                  >
                    Pertanyaan Sebelumnya
                  </button>
                  <span className="text-sm font-bold text-[#7D6455] tabular-nums">
                    {comprehensionIndex + 1} / {READING_COMPREHENSION_QUESTIONS.length}
                  </span>
                  <button
                    type="button"
                    disabled={
                      comprehensionIndex >= READING_COMPREHENSION_QUESTIONS.length - 1
                    }
                    onClick={() => {
                      playClickSound(soundEnabled);
                      setComprehensionIndex((i) =>
                        Math.min(READING_COMPREHENSION_QUESTIONS.length - 1, i + 1)
                      );
                    }}
                    className="tactile-button px-5 py-2.5 rounded-xl bg-[#FFB66D] disabled:opacity-45 text-[#3D2D24] font-bold text-sm md:text-base cursor-pointer disabled:cursor-not-allowed"
                  >
                    Pertanyaan Berikutnya
                  </button>
                </div>
              )}
            </div>
          </div>
        );
      }

      // HALAMAN 11 – AYO MENJAWAB!
      case 11:
        return <QuizActivity soundEnabled={soundEnabled} />;

      // HALAMAN 12 – AYO MENDESKRIPSIKAN!
      case 12:
        return (
          <DescriptionActivity
            images={images}
            soundEnabled={soundEnabled}
            onUploadImage={onUploadImage}
            onRemoveImage={onRemoveImage}
          />
        );

      // HALAMAN 13 – KESIMPULAN
      case 13:
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center animate-gentle-pop">
            <div className="lg:col-span-5">
              <PptImageFrame
                slotId="kucing_kesimpulan"
                imageUrl={images.kucing_kesimpulan}
                onUploadImage={onUploadImage}
                onRemoveImage={onRemoveImage}
                maxHeightClass="max-h-[300px]"
                hideUploadControls={isPresentation}
              />
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-base font-medium text-[#7D6455]">
                  Klik setiap kartu kesimpulan untuk membacanya bersama-sama:
                </p>
                <button
                  type="button"
                  onClick={() => speakIndonesian(CONCLUSION_POINTS.join(' '), true)}
                  className="tactile-button px-4 py-2 rounded-xl bg-[#E1F3FF] text-[#3D2D24] font-bold text-sm flex items-center gap-2 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4 text-[#0284C7]" />
                  <span>Bacakan Semua</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {CONCLUSION_POINTS.map((point, idx) => {
                  const checked = checkedConclusions.includes(idx);
                  return (
                    <button
                      key={point}
                      type="button"
                      onClick={() => {
                        playCorrectSound(soundEnabled);
                        if (!checked) {
                          setCheckedConclusions((prev) => [...prev, idx]);
                        }
                        if (soundEnabled) {
                          speakIndonesian(point, true);
                        }
                      }}
                      className={`tactile-button p-5 rounded-3xl border-2 text-left flex items-start gap-3.5 cursor-pointer ${
                        checked
                          ? 'bg-[#FFF3DF] border-[#FFB66D] text-[#3D2D24]'
                          : 'bg-white border-[#A9DDF5] text-[#594438] hover:bg-[#E1F3FF]'
                      }`}
                    >
                      <div className="w-9 h-9 rounded-xl bg-white border border-[#FFB66D] flex items-center justify-center shrink-0">
                        {checked ? (
                          <CheckCircle2 className="w-5 h-5 text-[#059669]" />
                        ) : (
                          <Award className="w-5 h-5 text-[#D97724]" />
                        )}
                      </div>
                      <p className="font-display font-extrabold text-lg md:text-xl leading-snug">
                        {point}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        );

      // HALAMAN 14 – REFLEKSI
      case 14:
        return (
          <ReflectionActivity
            images={images}
            soundEnabled={soundEnabled}
            onUploadImage={onUploadImage}
            onRemoveImage={onRemoveImage}
          />
        );

      // HALAMAN 15 – PENUTUP
      case 15:
        return (
          <div className="rounded-[28px] bg-white border-2 border-[#A9DDF5] p-6 md:p-10 storybook-shadow grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-gentle-pop">
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-[#D97724]">
                <Sparkles className="w-5 h-5" />
                <span>Pembelajaran Selesai</span>
              </div>

              <p className="font-display font-extrabold text-2xl sm:text-3xl leading-relaxed text-[#594438]">
                &ldquo;{CLOSING_TEXT}&rdquo;
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => speakIndonesian(CLOSING_TEXT, true)}
                  className="tactile-button px-5 py-3 rounded-2xl bg-[#E1F3FF] text-[#3D2D24] border border-[#A9DDF5] font-display font-bold text-base flex items-center gap-2 cursor-pointer"
                >
                  <Volume2 className="w-5 h-5 text-[#0284C7]" />
                  <span>Bacakan Pesan</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playClickSound(soundEnabled);
                    onGoHome();
                  }}
                  className="tactile-button px-6 py-3 rounded-2xl bg-[#FFB66D] hover:bg-[#fca652] text-[#3D2D24] font-display font-extrabold text-base flex items-center gap-2 cursor-pointer"
                >
                  <Home className="w-5 h-5" />
                  <span>Kembali ke Beranda</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playClickSound(soundEnabled);
                    onRestartLesson();
                  }}
                  className="tactile-button px-6 py-3 rounded-2xl bg-[#594438] hover:bg-[#3D2D24] text-white font-display font-bold text-base flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-5 h-5 text-[#FFB66D]" />
                  <span>Ulangi Pembelajaran</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <PptImageFrame
                slotId="penutup_murid_kucing"
                imageUrl={images.penutup_murid_kucing}
                onUploadImage={onUploadImage}
                onRemoveImage={onRemoveImage}
                maxHeightClass="max-h-[360px]"
                hideUploadControls={isPresentation}
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section
      key={slideNumber}
      className="w-full max-w-[1320px] mx-auto px-4 sm:px-8 py-2 flex-1 flex flex-col justify-center"
    >
      {renderSlideHeader()}
      {renderContent()}
    </section>
  );
};
