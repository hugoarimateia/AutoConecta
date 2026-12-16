import React from 'react';
import logoDarkWebp from '../../assets/brand/logo-dark-surface.webp';
import logoLightWebp from '../../assets/brand/logo-light-surface.webp';
import logoPillWebp from '../../assets/brand/logo-pill-yellow.webp';
import symbolBlack from '../../assets/brand/symbol-black.png';
import symbolYellow from '../../assets/brand/symbol-yellow.png';
import { useTheme } from '../../contexts/ThemeContext';

export type BrandLogoVariant = 'auto' | 'dark' | 'light' | 'pill' | 'symbol';
export type BrandLogoSize = 'sm' | 'md' | 'lg';

export function BrandLogo({
  variant = 'auto',
  size = 'md',
  alt = 'AutoConecta',
  className = '',
}: {
  variant?: BrandLogoVariant;
  size?: BrandLogoSize;
  alt?: string;
  className?: string;
}) {
  const { resolvedTheme } = useTheme();

  let src = resolvedTheme === 'light' ? logoLightWebp : logoDarkWebp;
  if (variant === 'dark') src = logoDarkWebp;
  else if (variant === 'light') src = logoLightWebp;
  else if (variant === 'pill') src = logoPillWebp;
  else if (variant === 'symbol') {
    src = resolvedTheme === 'light' ? symbolBlack : symbolYellow;
  }

  return (
    <span className={`brand-logo-wrap ${className}`.trim()}>
      <img
        src={src}
        alt={alt}
        className={`brand-logo-img ${variant === 'pill' ? 'pill' : size}`}
        decoding="async"
      />
    </span>
  );
}
