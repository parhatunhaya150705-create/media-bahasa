import React from 'react';
import { PageBackgroundVariant } from '../data/lessonData';

interface GardenDecorationsProps {
  variant?: PageBackgroundVariant;
}

export const GardenDecorations: React.FC<GardenDecorationsProps> = ({ variant = 'playground' }) => {
  const gradientByVariant: Record<PageBackgroundVariant, string> = {
    playground: 'linear-gradient(180deg, #E1F3FF 0%, #A9DDF5 34%, #FFF3DF 76%, #FFF3DF 100%)',
    classroom: 'linear-gradient(165deg, #E1F3FF 0%, #FFFFFF 45%, #FFF3DF 100%)',
    storybook: 'linear-gradient(175deg, #FFF3DF 0%, #FFFFFF 50%, #E1F3FF 100%)',
    gallery: 'linear-gradient(160deg, #E1F3FF 0%, #FFF3DF 60%, #E1F3FF 100%)',
    game: 'linear-gradient(180deg, #A9DDF5 0%, #E1F3FF 40%, #FFF3DF 100%)',
    stage: 'linear-gradient(180deg, #FFF3DF 0%, #FFE4BA 38%, #FFFFFF 100%)',
    reflection: 'linear-gradient(180deg, #FFF3DF 0%, #FFEDD5 55%, #E1F3FF 100%)',
  };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden select-none z-0"
    >
      <div
        className="absolute inset-0 transition-all duration-500"
        style={{ background: gradientByVariant[variant] }}
      />

      {/* Variant-specific scenic backdrops */}
      {variant === 'classroom' && (
        <>
          <div className="absolute top-0 left-0 right-0 h-28 bg-[#A9DDF5]/25 border-b border-[#A9DDF5]/40" />
          <div className="hidden lg:block absolute top-20 left-8 w-28 h-36 rounded-2xl bg-white/60 border-4 border-[#FFF3DF] shadow-inner" />
          <div className="hidden lg:block absolute top-20 right-8 w-28 h-36 rounded-2xl bg-white/60 border-4 border-[#FFF3DF] shadow-inner" />
        </>
      )}

      {variant === 'storybook' && (
        <div
          className="absolute inset-x-0 bottom-0 h-40 opacity-45"
          style={{
            background:
              'repeating-linear-gradient(90deg, rgba(255,182,109,0.12) 0px, rgba(255,182,109,0.12) 1px, transparent 1px, transparent 48px)',
          }}
        />
      )}

      {variant === 'stage' && (
        <>
          <svg
            className="absolute top-0 left-0 w-44 md:w-64 h-64 text-[#FFB66D]/35"
            viewBox="0 0 200 220"
            fill="currentColor"
          >
            <path d="M0 0 H200 C160 65 95 110 0 210 Z" />
          </svg>
          <svg
            className="absolute top-0 right-0 w-44 md:w-64 h-64 text-[#FFB66D]/35"
            viewBox="0 0 200 220"
            fill="currentColor"
          >
            <path d="M200 0 H0 C40 65 105 110 200 210 Z" />
          </svg>
        </>
      )}

      {variant === 'game' && (
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(#A9DDF5 2px, transparent 2px)',
            backgroundSize: '36px 36px',
          }}
        />
      )}

      {variant === 'reflection' && (
        <div
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[760px] h-[360px] rounded-full opacity-45 blur-2xl"
          style={{ background: 'radial-gradient(circle, #FFB66D 0%, transparent 70%)' }}
        />
      )}

      {/* Soft clouds */}
      <svg
        className="absolute top-6 left-[5%] w-36 h-20 text-white/80 animate-float-slow"
        viewBox="0 0 180 90"
        fill="currentColor"
      >
        <path d="M42 74h98a22 22 0 0 0 4-43.6A32 32 0 0 0 82 22a28 28 0 0 0-50.6 15A20 20 0 0 0 42 74Z" />
      </svg>

      <svg
        className="absolute top-12 right-[7%] w-44 h-24 text-white/75 animate-float-slow"
        style={{ animationDelay: '1.6s' }}
        viewBox="0 0 180 90"
        fill="currentColor"
      >
        <path d="M42 74h98a22 22 0 0 0 4-43.6A32 32 0 0 0 82 22a28 28 0 0 0-50.6 15A20 20 0 0 0 42 74Z" />
      </svg>

      {/* Subtle stars */}
      <svg
        className="absolute top-28 left-[18%] w-7 h-7 text-[#FFB66D]/60"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 2l2.6 5.9 6.4.6-4.8 4.2 1.4 6.3L12 15.8 6.4 19l1.4-6.3L3 8.5l6.4-.6L12 2z" />
      </svg>
      <svg
        className="absolute top-36 right-[20%] w-6 h-6 text-[#FFB66D]/55"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 2l2.6 5.9 6.4.6-4.8 4.2 1.4 6.3L12 15.8 6.4 19l1.4-6.3L3 8.5l6.4-.6L12 2z" />
      </svg>

      {/* Gentle paw prints around outer edges */}
      <svg
        className="absolute bottom-24 left-[4%] w-12 h-12 text-[#594438]/10 -rotate-12"
        viewBox="0 0 48 48"
        fill="currentColor"
      >
        <circle cx="14" cy="14" r="4" />
        <circle cx="24" cy="10" r="4" />
        <circle cx="34" cy="14" r="4" />
        <path d="M24 20c-6.5 0-11 5.5-11 11 0 4.2 3.2 7 7 7 1.8 0 3-.7 4-.7s2.2.7 4 .7c3.8 0 7-2.8 7-7 0-5.5-4.5-11-11-11z" />
      </svg>
      <svg
        className="absolute bottom-32 right-[5%] w-14 h-14 text-[#594438]/10 rotate-12"
        viewBox="0 0 48 48"
        fill="currentColor"
      >
        <circle cx="14" cy="14" r="4" />
        <circle cx="24" cy="10" r="4" />
        <circle cx="34" cy="14" r="4" />
        <path d="M24 20c-6.5 0-11 5.5-11 11 0 4.2 3.2 7 7 7 1.8 0 3-.7 4-.7s2.2.7 4 .7c3.8 0 7-2.8 7-7 0-5.5-4.5-11-11-11z" />
      </svg>

      {/* Soft garden hills at bottom */}
      <svg
        className="absolute bottom-0 left-0 w-full h-24 md:h-32 text-[#D5EFC8]/65"
        preserveAspectRatio="none"
        viewBox="0 0 1440 160"
        fill="currentColor"
      >
        <path d="M0,96 C260,30 520,145 810,92 C1080,42 1280,118 1440,84 L1440,160 L0,160 Z" />
      </svg>
      <svg
        className="absolute bottom-0 left-0 w-full h-16 md:h-24 text-[#BEE3AE]/55"
        preserveAspectRatio="none"
        viewBox="0 0 1440 120"
        fill="currentColor"
      >
        <path d="M0,70 C360,110 680,25 1040,76 C1240,104 1360,72 1440,56 L1440,120 L0,120 Z" />
      </svg>
    </div>
  );
};
