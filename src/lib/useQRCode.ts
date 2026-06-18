import { useEffect, useRef, type RefObject } from 'react';
import QRCodeStyling from 'qr-code-styling';
import type { QRStyle } from '../state/types';
import { buildQROptions } from './qrOptions';

interface UseQRCodeArgs {
  data: string;
  style: QRStyle;
  size: number;
}

/**
 * Wraps the imperative `qr-code-styling` library: creates a single instance,
 * appends it into `containerRef`, and calls `update()` whenever inputs change.
 * Returns a ref to the instance so callers can export it.
 */
export function useQRCode(
  containerRef: RefObject<HTMLDivElement>,
  { data, style, size }: UseQRCodeArgs,
): RefObject<QRCodeStyling | null> {
  const instanceRef = useRef<QRCodeStyling | null>(null);

  // Create the instance once and mount it into the container.
  useEffect(() => {
    const qr = new QRCodeStyling(buildQROptions({ data, style, size, type: 'canvas' }));
    instanceRef.current = qr;
    const container = containerRef.current;
    if (container) {
      container.innerHTML = '';
      qr.append(container);
    }
    return () => {
      instanceRef.current = null;
      if (container) container.innerHTML = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Re-render on any content/style/size change.
  useEffect(() => {
    instanceRef.current?.update(buildQROptions({ data, style, size, type: 'canvas' }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    data,
    size,
    style.fgColor,
    style.bgColor,
    style.transparentBg,
    style.dotType,
    style.cornerSquareType,
    style.errorCorrection,
    style.logoDataUrl,
  ]);

  return instanceRef;
}
