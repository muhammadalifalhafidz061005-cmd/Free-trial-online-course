import { useState } from 'react';
import { LOGO_URL } from '../config/siteConfig';

interface BrandLogoProps {
  variant?: 'header' | 'footer';
}

export function BrandLogo({ variant = 'header' }: BrandLogoProps) {
  const [imageError, setImageError] = useState(false);

  if (LOGO_URL && !imageError) {
    return (
      <img
        src={LOGO_URL}
        alt="Logo CekSkill oleh CekJasa"
        referrerPolicy="no-referrer"
        onError={() => setImageError(true)}
        className={
          variant === 'header'
            ? 'h-9 sm:h-10 w-auto object-contain shrink-0'
            : 'h-8 sm:h-9 w-auto object-contain shrink-0'
        }
      />
    );
  }

  return (
    <span className="font-display font-bold tracking-tight text-white text-lg whitespace-nowrap shrink-0">
      CekSkill
    </span>
  );
}
