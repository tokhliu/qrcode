import type { Options } from 'qr-code-styling';
import type { ErrorCorrectionLevel, QRStyle } from '../state/types';

/** When a logo is present, scannability requires high error correction. */
export function effectiveErrorCorrection(style: QRStyle): ErrorCorrectionLevel {
  if (style.logoDataUrl && style.errorCorrection !== 'H') return 'H';
  return style.errorCorrection;
}

export interface BuildOptionsArgs {
  data: string;
  style: QRStyle;
  size: number;
  type: 'canvas' | 'svg';
  /** Force an opaque background (used for JPG export which has no alpha). */
  opaqueBackground?: boolean;
}

export function buildQROptions({ data, style, size, type, opaqueBackground }: BuildOptionsArgs): Options {
  const transparent = style.transparentBg && !opaqueBackground;
  const backgroundColor = transparent ? 'rgba(0,0,0,0)' : style.bgColor;
  const margin = Math.max(8, Math.round(size * 0.05));

  return {
    width: size,
    height: size,
    type,
    data: data || ' ',
    margin,
    qrOptions: {
      errorCorrectionLevel: effectiveErrorCorrection(style),
    },
    dotsOptions: {
      color: style.fgColor,
      type: style.dotType,
    },
    cornersSquareOptions: {
      color: style.fgColor,
      type: style.cornerSquareType,
    },
    cornersDotOptions: {
      color: style.fgColor,
    },
    backgroundOptions: {
      color: backgroundColor,
    },
    image: style.logoDataUrl ?? undefined,
    imageOptions: {
      crossOrigin: 'anonymous',
      margin: 4,
      imageSize: 0.28,
      hideBackgroundDots: true,
    },
  };
}
