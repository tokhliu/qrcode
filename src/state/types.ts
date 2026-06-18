export type DotType =
  | 'square'
  | 'rounded'
  | 'dots'
  | 'classy'
  | 'classy-rounded'
  | 'extra-rounded';

export type CornerSquareType = 'square' | 'dot' | 'extra-rounded';

export type ErrorCorrectionLevel = 'L' | 'M' | 'Q' | 'H';

export type ExportFormat = 'png' | 'svg' | 'jpeg';

export interface QRStyle {
  fgColor: string;
  bgColor: string;
  /** When true, background is rendered transparent (raster JPG forces white). */
  transparentBg: boolean;
  dotType: DotType;
  cornerSquareType: CornerSquareType;
  errorCorrection: ErrorCorrectionLevel;
  /** Data URL of an uploaded center logo, or null. */
  logoDataUrl: string | null;
}

export const DEFAULT_STYLE: QRStyle = {
  fgColor: '#000000',
  bgColor: '#ffffff',
  transparentBg: false,
  dotType: 'square',
  cornerSquareType: 'square',
  errorCorrection: 'Q',
  logoDataUrl: null,
};
