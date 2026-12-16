import { useState } from 'react';
import { Shield } from 'lucide-react';

interface BrandLogoProps {
  size?: 'nav' | 'footer';
}

export default function BrandLogo({ size = 'nav' }: BrandLogoProps) {
  const [imgError, setImgError] = useState(false);

  const circleSize =
    size === 'nav' ? 'w-11 h-11 sm:w-12 sm:h-12' : 'w-12 h-12';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <span
        className={`relative ${circleSize} rounded-full overflow-hidden shrink-0 bg-[#D9771A]`}
      >
        {!imgError ? (
          <img
            src="/assets/aistudio/image_4aaf3954.png"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="absolute max-w-none w-[376%] h-[136%] -left-[18.4%] -top-[19.9%] select-none pointer-events-none"
          />
        ) : (
          <span className="w-full h-full flex items-center justify-center text-white">
            <Shield className="w-5 h-5" />
          </span>
        )}
      </span>

      <span className="inline-flex flex-col leading-none text-left">
        <span className="font-display text-sm sm:text-[15px] font-bold tracking-[0.22em] text-white">
          LIONSGATE
        </span>
        <span className="mt-1 inline-flex items-center gap-1.5">
          <span className="font-display text-xs sm:text-[13px] font-semibold tracking-[0.21em] text-slate-100">
            LOGISTICS
          </span>
          <svg
            viewBox="0 0 28 16"
            className="w-5 h-3 text-orange-400 shrink-0"
            aria-hidden="true"
          >
            <path
              d="M1 3 Q4.5 0.5 8 3 T15 3 T22 3 T27 3"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <path
              d="M1 8 Q4.5 5.5 8 8 T15 8 T22 8 T27 8"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <path
              d="M1 13 Q4.5 10.5 8 13 T15 13 T22 13 T27 13"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
          </svg>
        </span>
      </span>
    </span>
  );
}
