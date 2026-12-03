import React from 'react';
import { QuizOption } from '../data/lessonData';

export const StudyGoalIllustration: React.FC = () => (
  <svg
    viewBox="0 0 420 315"
    className="w-full h-auto max-h-[300px] rounded-2xl block mx-auto"
    role="img"
    aria-label="Ilustrasi murid SD belajar mengamati kucing"
  >
    <defs>
      <linearGradient id="sgBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#D7F0FF" />
        <stop offset="68%" stopColor="#FFF5E2" />
        <stop offset="100%" stopColor="#F8D9B0" />
      </linearGradient>
      <radialGradient id="sgSkin" cx="40%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#FCD8B8" />
        <stop offset="100%" stopColor="#E9AE82" />
      </radialGradient>
      <radialGradient id="sgCat" cx="35%" cy="35%" r="70%">
        <stop offset="0%" stopColor="#FFD29B" />
        <stop offset="100%" stopColor="#E88E3C" />
      </radialGradient>
    </defs>

    <rect width="420" height="315" rx="20" fill="url(#sgBg)" />

    {/* Classroom window & board */}
    <rect x="26" y="24" width="110" height="90" rx="12" fill="#FFFFFF" stroke="#A9DDF5" strokeWidth="4" />
    <path d="M26 70 H136 M81 24 V114" stroke="#A9DDF5" strokeWidth="3" />
    <circle cx="54" cy="46" r="10" fill="#FFE082" />
    <path d="M32 106 Q56 84 80 100 T130 96 V110 H32 Z" fill="#A5D6A7" />

    <rect x="168" y="24" width="224" height="106" rx="14" fill="#FFFDF8" stroke="#D7B799" strokeWidth="5" />
    <circle cx="215" cy="76" r="26" fill="#E1F3FF" stroke="#A9DDF5" strokeWidth="3" />
    {/* Little cat sketch on board */}
    <circle cx="215" cy="78" r="14" fill="#FFB66D" stroke="#594438" strokeWidth="2" />
    <path d="M204 68 L207 57 L214 65 Z M226 68 L223 57 L216 65 Z" fill="#FFB66D" stroke="#594438" strokeWidth="2" />
    <circle cx="210" cy="76" r="2" fill="#594438" />
    <circle cx="220" cy="76" r="2" fill="#594438" />
    <path d="M258 56 H364 M258 76 H348 M258 96 H330" stroke="#7D6455" strokeWidth="5" strokeLinecap="round" opacity="0.45" />

    {/* Wooden Desk */}
    <rect x="30" y="232" width="360" height="22" rx="8" fill="#D99B66" stroke="#594438" strokeWidth="2.5" />
    <rect x="52" y="254" width="18" height="50" fill="#B97B48" />
    <rect x="350" y="254" width="18" height="50" fill="#B97B48" />

    {/* Student in white-and-red SD uniform sitting happily */}
    <ellipse cx="145" cy="218" rx="44" ry="30" fill="#FFFFFF" stroke="#594438" strokeWidth="2.5" />
    <path d="M138 190 L145 232 L152 190 Z" fill="#DC2626" />
    <circle cx="145" cy="148" r="38" fill="url(#sgSkin)" stroke="#594438" strokeWidth="2.5" />
    {/* Hair */}
    <path d="M107 144 C107 104 183 104 183 144 C172 126 122 124 107 144 Z" fill="#3D2D24" />
    <circle cx="185" cy="132" r="14" fill="#3D2D24" />
    <circle cx="179" cy="130" r="4" fill="#DC2626" />
    {/* Eyes & Smile */}
    <circle cx="131" cy="150" r="4.5" fill="#3D2D24" />
    <circle cx="159" cy="150" r="4.5" fill="#3D2D24" />
    <circle cx="132.5" cy="148.5" r="1.5" fill="#FFFFFF" />
    <circle cx="160.5" cy="148.5" r="1.5" fill="#FFFFFF" />
    <ellipse cx="122" cy="160" rx="6" ry="3.5" fill="#F48FB1" opacity="0.55" />
    <ellipse cx="168" cy="160" rx="6" ry="3.5" fill="#F48FB1" opacity="0.55" />
    <path d="M136 166 Q145 174 154 166" stroke="#594438" strokeWidth="2.8" strokeLinecap="round" fill="none" />

    {/* Open Storybook on Desk */}
    <path d="M190 228 L244 214 L244 234 L190 234 Z" fill="#FFFFFF" stroke="#594438" strokeWidth="2" />
    <path d="M298 228 L244 214 L244 234 L298 234 Z" fill="#FFF3DF" stroke="#594438" strokeWidth="2" />

    {/* Cute Cat Sitting on Right Side of Desk */}
    <path d="M352 214 C378 214 388 188 374 176" stroke="#E88E3C" strokeWidth="11" strokeLinecap="round" fill="none" />
    <ellipse cx="328" cy="212" rx="24" ry="22" fill="url(#sgCat)" stroke="#594438" strokeWidth="2.2" />
    <ellipse cx="328" cy="217" rx="13" ry="14" fill="#FFF3DF" />
    <circle cx="328" cy="176" r="24" fill="url(#sgCat)" stroke="#594438" strokeWidth="2.2" />
    <path d="M308 162 L310 142 L324 155 Z" fill="url(#sgCat)" stroke="#594438" strokeWidth="2.2" />
    <path d="M348 162 L346 142 L332 155 Z" fill="url(#sgCat)" stroke="#594438" strokeWidth="2.2" />
    <path d="M311 160 L312 148 L320 156 Z" fill="#F8BBD0" />
    <path d="M345 160 L344 148 L336 156 Z" fill="#F8BBD0" />
    <circle cx="319" cy="175" r="4" fill="#3D2D24" />
    <circle cx="337" cy="175" r="4" fill="#3D2D24" />
    <circle cx="320" cy="173.5" r="1.5" fill="#FFFFFF" />
    <circle cx="338" cy="173.5" r="1.5" fill="#FFFFFF" />
    <polygon points="325,182 331,182 328,186" fill="#F48FB1" />
    <path d="M322 189 Q328 193 334 189" stroke="#594438" strokeWidth="2" strokeLinecap="round" fill="none" />

    {/* Magnifying Glass held by student */}
    <circle cx="212" cy="196" r="18" fill="#E1F3FF" fillOpacity="0.65" stroke="#0284C7" strokeWidth="4" />
    <path d="M198 208 L180 224" stroke="#594438" strokeWidth="6" strokeLinecap="round" />
  </svg>
);

export const ThinkingStudentIllustration: React.FC = () => (
  <svg
    viewBox="0 0 380 320"
    className="w-full h-auto max-h-[300px] rounded-2xl block mx-auto"
    role="img"
    aria-label="Ilustrasi murid SD sedang berpikir dan menyampaikan pendapat tentang kucing"
  >
    <defs>
      <linearGradient id="trBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFF0DB" />
        <stop offset="100%" stopColor="#E1F3FF" />
      </linearGradient>
      <radialGradient id="trSkin" cx="40%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#FCD8B8" />
        <stop offset="100%" stopColor="#E9AE82" />
      </radialGradient>
    </defs>

    <rect width="380" height="320" rx="22" fill="url(#trBg)" />

    {/* Warm radiant sun */}
    <circle cx="64" cy="64" r="28" fill="#FFD580" opacity="0.65" />

    {/* Thought Cloud containing cute cat */}
    <path
      d="M225 148 H312 A26 26 0 0 0 318 98 A36 36 0 0 0 248 86 A30 30 0 0 0 198 106 A24 24 0 0 0 225 148 Z"
      fill="#FFFFFF"
      stroke="#A9DDF5"
      strokeWidth="3.5"
    />
    <circle cx="192" cy="162" r="9" fill="#FFFFFF" stroke="#A9DDF5" strokeWidth="2.5" />
    <circle cx="174" cy="178" r="5.5" fill="#FFFFFF" stroke="#A9DDF5" strokeWidth="2" />

    {/* Mini Cat inside thought bubble */}
    <circle cx="268" cy="112" r="24" fill="#FFB66D" stroke="#594438" strokeWidth="2.2" />
    <path d="M249 98 L252 78 L264 90 Z" fill="#FFB66D" stroke="#594438" strokeWidth="2.2" />
    <path d="M287 98 L284 78 L272 90 Z" fill="#FFB66D" stroke="#594438" strokeWidth="2.2" />
    <circle cx="260" cy="110" r="3.5" fill="#3D2D24" />
    <circle cx="276" cy="110" r="3.5" fill="#3D2D24" />
    <circle cx="261" cy="108.8" r="1.2" fill="#FFFFFF" />
    <circle cx="277" cy="108.8" r="1.2" fill="#FFFFFF" />
    <polygon points="265,116 271,116 268,120" fill="#F48FB1" />
    <path d="M262 123 Q268 127 274 123" stroke="#594438" strokeWidth="2" strokeLinecap="round" fill="none" />

    {/* Happy SD Boy thinking and raising hand to share */}
    <ellipse cx="122" cy="276" rx="54" ry="38" fill="#FFFFFF" stroke="#594438" strokeWidth="2.5" />
    <path d="M115 240 L122 296 L129 240 Z" fill="#DC2626" />
    <rect x="86" y="294" width="72" height="24" rx="6" fill="#DC2626" />

    {/* Raised speaking hand */}
    <path d="M168 258 Q196 226 196 196" stroke="#FFFFFF" strokeWidth="18" strokeLinecap="round" fill="none" />
    <path d="M168 258 Q196 226 196 196" stroke="#594438" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    <circle cx="196" cy="192" r="11" fill="url(#trSkin)" stroke="#594438" strokeWidth="2.2" />

    {/* Chin-resting thinking hand */}
    <circle cx="138" cy="236" r="10" fill="url(#trSkin)" stroke="#594438" strokeWidth="2.2" />

    {/* Head */}
    <circle cx="122" cy="186" r="44" fill="url(#trSkin)" stroke="#594438" strokeWidth="2.5" />
    <path
      d="M78 182 C78 134 166 134 166 182 C155 158 130 156 116 164 C102 158 86 166 78 182 Z"
      fill="#3D2D24"
    />
    <circle cx="106" cy="186" r="4.8" fill="#3D2D24" />
    <circle cx="138" cy="186" r="4.8" fill="#3D2D24" />
    <circle cx="107.5" cy="184" r="1.6" fill="#FFFFFF" />
    <circle cx="139.5" cy="184" r="1.6" fill="#FFFFFF" />
    <ellipse cx="95" cy="198" rx="6.5" ry="3.8" fill="#F48FB1" opacity="0.55" />
    <ellipse cx="149" cy="198" rx="6.5" ry="3.8" fill="#F48FB1" opacity="0.55" />
    <path d="M111 206 Q122 215 133 206" stroke="#594438" strokeWidth="2.8" strokeLinecap="round" fill="none" />

    {/* Cute orange cat sitting next to student */}
    <ellipse cx="290" cy="272" rx="34" ry="26" fill="#FFB66D" stroke="#594438" strokeWidth="2.2" />
    <circle cx="290" cy="232" r="24" fill="#FFB66D" stroke="#594438" strokeWidth="2.2" />
    <path d="M270 218 L272 198 L286 210 Z" fill="#FFB66D" stroke="#594438" strokeWidth="2.2" />
    <path d="M310 218 L308 198 L294 210 Z" fill="#FFB66D" stroke="#594438" strokeWidth="2.2" />
    <circle cx="282" cy="230" r="3.6" fill="#3D2D24" />
    <circle cx="298" cy="230" r="3.6" fill="#3D2D24" />
    <polygon points="287,236 293,236 290,240" fill="#F48FB1" />
    <path d="M283 243 Q290 248 297 243" stroke="#594438" strokeWidth="2" strokeLinecap="round" fill="none" />
  </svg>
);

export const QuizOptionArtwork: React.FC<{ type: QuizOption['visualType'] }> = ({ type }) => {
  switch (type) {
    case 'kaki':
      return (
        <svg viewBox="0 0 110 110" className="w-24 h-24">
          <rect width="110" height="110" rx="18" fill="#FFF3DF" />
          {/* Cute walking cat leg & soft paw */}
          <path
            d="M42 20 C40 42 38 62 34 76 C28 84 32 94 48 94 C64 94 74 86 70 76 C66 64 64 42 64 20 Z"
            fill="#FFB66D"
            stroke="#594438"
            strokeWidth="2.8"
          />
          <ellipse cx="48" cy="86" rx="17" ry="8" fill="#FFFFFF" stroke="#594438" strokeWidth="2.2" />
          <path d="M40 84 V92 M48 84 V93 M56 84 V92" stroke="#594438" strokeWidth="2" strokeLinecap="round" />
          <path d="M44 36 H56 M43 50 H55" stroke="#D97724" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'telinga':
      return (
        <svg viewBox="0 0 110 110" className="w-24 h-24">
          <rect width="110" height="110" rx="18" fill="#E1F3FF" />
          {/* Two fluffy cat ears */}
          <path d="M18 76 L26 24 L52 58 Z" fill="#FFB66D" stroke="#594438" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M25 68 L30 36 L46 58 Z" fill="#F8BBD0" />
          <path d="M92 76 L84 24 L58 58 Z" fill="#FFB66D" stroke="#594438" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M85 68 L80 36 L64 58 Z" fill="#F8BBD0" />
          <path d="M22 76 Q55 64 88 76" stroke="#594438" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'ekor':
      return (
        <svg viewBox="0 0 110 110" className="w-24 h-24">
          <rect width="110" height="110" rx="18" fill="#FFF3DF" />
          {/* Fluffy striped cat tail */}
          <path
            d="M24 84 C26 52 54 64 68 38 C76 22 92 26 86 44 C76 74 44 68 38 86"
            stroke="#594438"
            strokeWidth="18"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M24 84 C26 52 54 64 68 38 C76 22 92 26 86 44 C76 74 44 68 38 86"
            stroke="#FFB66D"
            strokeWidth="13"
            strokeLinecap="round"
            fill="none"
          />
          <path d="M45 64 L51 74 M62 46 L70 55" stroke="#D97724" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'hidung':
      return (
        <svg viewBox="0 0 110 110" className="w-24 h-24">
          <rect width="110" height="110" rx="18" fill="#E1F3FF" />
          <ellipse cx="55" cy="58" rx="32" ry="26" fill="#FFF3DF" stroke="#594438" strokeWidth="2.5" />
          <path d="M40 48 H70 L55 64 Z" fill="#F48FB1" stroke="#594438" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M55 64 V73 M42 74 Q55 82 68 74" stroke="#594438" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <path d="M16 54 H34 M16 64 H34 M76 54 H94 M76 64 H94" stroke="#594438" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'bulu':
      return (
        <svg viewBox="0 0 110 110" className="w-24 h-24">
          <rect width="110" height="110" rx="18" fill="#FFF3DF" />
          {/* Soft fluffy fur cloud tuft */}
          <path
            d="M32 76 C18 76 16 58 26 50 C22 36 38 24 52 32 C62 20 82 26 82 44 C94 50 92 70 78 76 Z"
            fill="#FFFFFF"
            stroke="#594438"
            strokeWidth="2.6"
          />
          <path d="M36 52 Q44 44 52 52 M56 46 Q64 38 72 46 M44 64 Q52 56 60 64" stroke="#FFB66D" strokeWidth="3" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'sisik':
      return (
        <svg viewBox="0 0 110 110" className="w-24 h-24">
          <rect width="110" height="110" rx="18" fill="#E1F3FF" />
          <path d="M18 36 A18 18 0 0 0 54 36 A18 18 0 0 0 90 36" fill="#7DD3FC" stroke="#0284C7" strokeWidth="3" />
          <path d="M18 58 A18 18 0 0 0 54 58 A18 18 0 0 0 90 58" fill="#38BDF8" stroke="#0284C7" strokeWidth="3" />
          <path d="M36 78 A18 18 0 0 0 72 78" fill="#7DD3FC" stroke="#0284C7" strokeWidth="3" />
        </svg>
      );
    case 'cangkang':
      return (
        <svg viewBox="0 0 110 110" className="w-24 h-24">
          <rect width="110" height="110" rx="18" fill="#FFF3DF" />
          <path
            d="M22 76 C22 44 42 26 62 26 C80 26 92 42 92 64 C92 78 78 84 56 84 C34 84 22 80 22 76 Z"
            fill="#FFB66D"
            stroke="#594438"
            strokeWidth="2.6"
          />
          <path d="M58 58 C58 48 68 46 70 54 C72 64 54 70 46 60 C38 48 52 36 66 38" stroke="#594438" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'daun':
      return (
        <svg viewBox="0 0 110 110" className="w-24 h-24">
          <rect width="110" height="110" rx="18" fill="#ECFDF5" />
          <path
            d="M24 82 C24 44 52 22 86 24 C84 60 62 84 24 82 Z"
            fill="#86EFAC"
            stroke="#166534"
            strokeWidth="2.6"
          />
          <path d="M22 84 L74 34 M44 62 L44 46 M58 50 L72 50" stroke="#166534" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'dua':
    case 'empat':
    case 'enam':
    case 'delapan': {
      const count = type === 'dua' ? 2 : type === 'empat' ? 4 : type === 'enam' ? 6 : 8;
      return (
        <div className="w-24 h-24 rounded-[18px] bg-[#FFF3DF] p-2 grid grid-cols-2 place-items-center gap-1">
          {Array.from({ length: count }).map((_, idx) => (
            <svg key={idx} viewBox="0 0 32 32" className="w-6 h-6">
              <circle cx="9" cy="9" r="3" fill="#FFB66D" stroke="#594438" strokeWidth="1.5" />
              <circle cx="16" cy="6" r="3" fill="#FFB66D" stroke="#594438" strokeWidth="1.5" />
              <circle cx="23" cy="9" r="3" fill="#FFB66D" stroke="#594438" strokeWidth="1.5" />
              <ellipse cx="16" cy="20" rx="7.5" ry="6.5" fill="#FFB66D" stroke="#594438" strokeWidth="1.5" />
            </svg>
          ))}
        </div>
      );
    }
  }
};
