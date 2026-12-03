import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, Trophy, XCircle, ArrowRight } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/lessonData';
import { QuizOptionArtwork } from './CartoonIllustrations';
import {
  playCelebrationSound,
  playClickSound,
  playCorrectSound,
  playTryAgainSound,
  speakIndonesian,
} from '../utils/audio';

interface QuizActivityProps {
  soundEnabled: boolean;
}

export const QuizActivity: React.FC<QuizActivityProps> = ({ soundEnabled }) => {
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [score, setScore] = useState<number>(0);
  const [answeredCorrectly, setAnsweredCorrectly] = useState<boolean[]>([]);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const currentQuestion = QUIZ_QUESTIONS[questionIndex];
  const isAnswered = selectedOptionId !== null;
  const isCorrect = selectedOptionId === currentQuestion.correctOptionId;

  const handleSelectOption = (optionId: string) => {
    if (isAnswered) return;
    setSelectedOptionId(optionId);
    const correct = optionId === currentQuestion.correctOptionId;

    if (correct) {
      setScore((s) => s + 1);
      playCorrectSound(soundEnabled);
      if (soundEnabled) {
        speakIndonesian(currentQuestion.explanation, true);
      }
    } else {
      playTryAgainSound(soundEnabled);
      if (soundEnabled) {
        speakIndonesian('Belum tepat, yuk perhatikan lagi.', true);
      }
    }

    setAnsweredCorrectly((prev) => [...prev, correct]);
  };

  const handleNext = () => {
    playClickSound(soundEnabled);
    if (questionIndex < QUIZ_QUESTIONS.length - 1) {
      setQuestionIndex((i) => i + 1);
      setSelectedOptionId(null);
    } else {
      setIsFinished(true);
      playCelebrationSound(soundEnabled);
    }
  };

  const handleRestart = () => {
    playClickSound(soundEnabled);
    setQuestionIndex(0);
    setSelectedOptionId(null);
    setScore(0);
    setAnsweredCorrectly([]);
    setIsFinished(false);
  };

  if (isFinished) {
    const percentage = Math.round((score / QUIZ_QUESTIONS.length) * 100);
    return (
      <div className="rounded-3xl bg-white border-2 border-[#A9DDF5] p-8 md:p-10 storybook-shadow text-center max-w-2xl mx-auto animate-gentle-pop space-y-5">
        <div className="w-20 h-20 rounded-3xl bg-[#FFF3DF] border-2 border-[#FFB66D] flex items-center justify-center mx-auto animate-soft-bounce">
          <Trophy className="w-10 h-10 text-[#D97724]" />
        </div>

        <div className="space-y-2">
          <p className="text-sm font-bold text-[#7D6455]">Hasil Kuis Ayo Menjawab</p>
          <h3 className="font-display font-extrabold text-3xl md:text-4xl text-[#594438]">
            Hebat! Skor Kamu {score} dari {QUIZ_QUESTIONS.length}
          </h3>
          <p className="text-lg text-[#7D6455] font-medium tabular-nums">
            Nilai Akhir: {percentage} · Jawaban Benar: {score} soal
          </p>
        </div>

        <div className="flex justify-center gap-3 pt-2">
          {QUIZ_QUESTIONS.map((q, idx) => (
            <div
              key={q.id}
              className={`px-4 py-2 rounded-xl border text-sm font-bold flex items-center gap-1.5 ${
                answeredCorrectly[idx]
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-amber-50 border-amber-300 text-amber-800'
              }`}
            >
              {answeredCorrectly[idx] ? (
                <CheckCircle2 className="w-4 h-4" />
              ) : (
                <XCircle className="w-4 h-4" />
              )}
              <span>Soal {idx + 1}</span>
            </div>
          ))}
        </div>

        <div className="pt-3">
          <button
            type="button"
            onClick={handleRestart}
            className="tactile-button px-7 py-3.5 rounded-2xl bg-[#FFB66D] hover:bg-[#fca652] text-[#3D2D24] font-display font-extrabold text-base md:text-lg inline-flex items-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Ulangi Kuis</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Quiz Top Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-2">
        <div className="flex items-center gap-2 text-sm md:text-base font-bold text-[#594438] tabular-nums">
          <HelpCircle className="w-5 h-5 text-[#0284C7]" />
          <span>
            Pertanyaan {questionIndex + 1} dari {QUIZ_QUESTIONS.length}
          </span>
        </div>
        <div className="text-sm md:text-base font-bold text-[#594438] tabular-nums">
          Skor Sementara: {score}
        </div>
      </div>

      {/* Question Card */}
      <div
        key={currentQuestion.id}
        className="rounded-3xl bg-white border-2 border-[#A9DDF5] p-6 md:p-8 storybook-shadow space-y-6 animate-gentle-pop"
      >
        <h3 className="font-display font-extrabold text-2xl md:text-3xl text-[#594438] leading-snug text-center">
          {currentQuestion.id}. {currentQuestion.question}
        </h3>

        {/* Picture Options Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {currentQuestion.options.map((opt) => {
            const isThisSelected = selectedOptionId === opt.id;
            const isThisCorrect = opt.id === currentQuestion.correctOptionId;

            let cardStyle =
              'bg-[#FFF3DF]/60 border-[#A9DDF5] hover:bg-[#E1F3FF] text-[#594438]';
            if (isAnswered) {
              if (isThisCorrect) {
                cardStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900 ring-2 ring-emerald-300';
              } else if (isThisSelected && !isThisCorrect) {
                cardStyle = 'bg-red-50 border-red-400 text-red-900';
              } else {
                cardStyle = 'bg-white border-slate-200 text-[#7D6455] opacity-65';
              }
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectOption(opt.id)}
                className={`tactile-button p-4 md:p-5 rounded-2xl border-2 flex flex-col items-center justify-center gap-3 cursor-pointer disabled:cursor-default ${cardStyle}`}
              >
                <div className="w-28 h-28 rounded-2xl bg-white border border-[#594438]/10 flex items-center justify-center p-1">
                  <QuizOptionArtwork type={opt.visualType} />
                </div>
                <span className="font-display font-extrabold text-lg md:text-xl">
                  {opt.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Feedback & Next */}
        {isAnswered && (
          <div
            className={`rounded-2xl p-4 md:p-5 border-2 flex flex-col sm:flex-row items-center justify-between gap-4 animate-gentle-pop ${
              isCorrect
                ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                : 'bg-amber-50 border-amber-400 text-[#594438]'
            }`}
          >
            <div className="flex items-center gap-3">
              {isCorrect ? (
                <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0" />
              ) : (
                <XCircle className="w-7 h-7 text-red-600 shrink-0" />
              )}
              <div>
                <p className="font-display font-extrabold text-lg">
                  {isCorrect ? 'Jawaban Benar!' : 'Belum Tepat'}
                </p>
                <p className="text-sm md:text-base font-medium">
                  {isCorrect
                    ? currentQuestion.explanation
                    : `Jawaban yang benar adalah "${
                        currentQuestion.options.find(
                          (o) => o.id === currentQuestion.correctOptionId
                        )?.label
                      }".`}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="tactile-button px-6 py-3 rounded-xl bg-[#FFB66D] hover:bg-[#fca652] text-[#3D2D24] font-display font-extrabold text-base flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>
                {questionIndex < QUIZ_QUESTIONS.length - 1 ? 'Lanjut' : 'Lihat Skor'}
              </span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
