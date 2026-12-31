/**
 * Image pre-processing before OCR (OMX-029 AC4): decode, downscale long edge to ≤ 2,000 px and
 * convert to grayscale with a mild contrast stretch, which helps Tesseract on coloured slips.
 */
import { targetSize } from '../../domain/file';
import { OcrError } from './types';

export interface PreparedImage {
  blob: Blob;
  /** The same pixels, kept to cut out one spot later (null when no 2D context). */
  canvas: HTMLCanvasElement | null;
}

const toPng = (canvas: HTMLCanvasElement) =>
  new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));

export async function preprocessImage(image: Blob): Promise<PreparedImage> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(image);
  } catch {
    throw new OcrError('corrupt');
  }
  const { width, height } = targetSize(bitmap.width, bitmap.height);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) {
    bitmap.close();
    return { blob: image, canvas: null };
  }
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  const img = ctx.getImageData(0, 0, width, height);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const y = 0.299 * d[i]! + 0.587 * d[i + 1]! + 0.114 * d[i + 2]!;
    // contrast stretch around mid-grey
    const v = Math.max(0, Math.min(255, (y - 128) * 1.25 + 128));
    d[i] = d[i + 1] = d[i + 2] = v;
  }
  ctx.putImageData(img, 0, 0);
  return { blob: (await toPng(canvas)) ?? image, canvas };
}

/** BUG-048: one box of the prepared image with a margin, scaled by `scale`. */
export async function cropImage(
  source: HTMLCanvasElement,
  box: { x0: number; y0: number; x1: number; y1: number },
  margin: number,
  scale: number,
): Promise<Blob | null> {
  const x0 = Math.max(0, box.x0 - margin);
  const y0 = Math.max(0, box.y0 - margin);
  const w = Math.min(source.width, box.x1 + margin) - x0;
  const h = Math.min(source.height, box.y1 + margin) - y0;
  if (w <= 0 || h <= 0) return null;
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(w * scale));
  canvas.height = Math.max(1, Math.round(h * scale));
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(source, x0, y0, w, h, 0, 0, canvas.width, canvas.height);
  return toPng(canvas);
}
