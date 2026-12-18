import React, { useEffect, useState } from 'react';
import logoDarkWebp from '../../assets/brand/logo-dark-surface.webp';
import logoLightWebp from '../../assets/brand/logo-light-surface.webp';
import symbolBlack from '../../assets/brand/symbol-black.png';
import symbolYellow from '../../assets/brand/symbol-yellow.png';
import { useTheme } from '../../contexts/ThemeContext';

export type BrandLogoVariant = 'auto' | 'dark' | 'light' | 'pill' | 'symbol';
export type BrandLogoSize = 'sm' | 'md' | 'lg';

const WORDMARK_DIMENSIONS: Record<BrandLogoSize, { width: number; height: number }> = {
  sm: { width: 188, height: 24 },
  md: { width: 236, height: 30 },
  lg: { width: 298, height: 38 },
};

const SYMBOL_DIMENSIONS: Record<BrandLogoSize, { width: number; height: number }> = {
  sm: { width: 24, height: 24 },
  md: { width: 30, height: 30 },
  lg: { width: 38, height: 38 },
};

export function BrandLogo({
  variant = 'auto',
  size = 'md',
  alt = 'AutoConecta',
  className = '',
  priority = false,
  loading,
}: {
  variant?: BrandLogoVariant;
  size?: BrandLogoSize;
  alt?: string;
  className?: string;
  priority?: boolean;
  loading?: 'eager' | 'lazy';
}) {
  const { resolvedTheme } = useTheme();
  const [pillSrc, setPillSrc] = useState<string | null>(null);

  useEffect(() => {
    if (variant !== 'pill') return;
    let active = true;
    void import('../../assets/brand/logo-pill-yellow.webp').then((mod) => {
      if (active) setPillSrc(mod.default);
    });
    return () => {
      active = false;
    };
  }, [variant]);

  let src = resolvedTheme === 'light' ? logoLightWebp : logoDarkWebp;
  if (variant === 'dark') src = logoDarkWebp;
  else if (variant === 'light') src = logoLightWebp;
  else if (variant === 'pill') src = pillSrc || logoLightWebp;
  else if (variant === 'symbol') {
    src = resolvedTheme === 'light' ? symbolBlack : symbolYellow;
  }

  const dims =
    variant === 'pill'
      ? { width: 233, height: 44 }
      : variant === 'symbol'
        ? SYMBOL_DIMENSIONS[size]
        : WORDMARK_DIMENSIONS[size];

  const resolvedLoading = loading || (priority ? 'eager' : 'eager');

  return (
    <span className={`brand-logo-wrap ${className}`.trim()}>
      <img
        src={src}
        alt={alt}
        width={dims.width}
        height={dims.height}
        className={`brand-logo-img ${variant === 'pill' ? 'pill' : size}`}
        decoding="async"
        loading={resolvedLoading}
        fetchPriority={priority ? 'high' : undefined}
      />
    </span>
  );
}
