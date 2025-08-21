// src/components/Adsense.tsx
'use client';
import React from 'react';

/**
 * Ads component (disabled)
 *
 * 広告を一旦オフにするため、ここでは何も描画しません。
 * 将来広告を復活させる場合は、以前の実装を戻し、
 * UI_CONFIG.enableAds と NEXT_PUBLIC_ADSENSE_CLIENT を使うようにしてください。
 */

export default function Adsense({ slot, className }: { slot?: string; className?: string }) {
  // 広告は無効化しているため null を返す
  return null;
}
