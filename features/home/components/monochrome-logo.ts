const MAX_SIDE = 480;
const INK = 75; // dark grey

export type LogoPictures = { grey: string; colored: string; background?: string };

/**
 * Redraws a logo as dark grey on transparent, cropped to its artwork. Gym logos come on white,
 * black or coloured backgrounds, so "ink" is whatever differs from the top-left pixel.
 * Also returns the same crop in its own colours, with the background it was drawn on.
 */
export function toMonochromeLogo(image: HTMLImageElement): LogoPictures {
  const scale = Math.min(1, MAX_SIDE / Math.max(image.naturalWidth, image.naturalHeight));
  const width = Math.max(1, Math.round(image.naturalWidth * scale));
  const height = Math.max(1, Math.round(image.naturalHeight * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("canvas unavailable");
  context.drawImage(image, 0, 0, width, height);
  const frame = context.getImageData(0, 0, width, height);
  const px = frame.data;
  // Sample inside the edge, which is often anti-aliased.
  const corner = (Math.min(2, height - 1) * width + Math.min(2, width - 1)) * 4;
  const [r, g, b, a] = [px[corner], px[corner + 1], px[corner + 2], px[corner + 3]];

  let left = width, top = height, right = -1, bottom = -1;
  for (let i = 0; i < px.length; i += 4) {
    const difference =
      a < 20 ? 1 : Math.max(Math.abs(px[i] - r), Math.abs(px[i + 1] - g), Math.abs(px[i + 2] - b)) / 255;
    const alpha = Math.min(1, Math.max(0, (difference - 0.08) * 3)) * px[i + 3];
    px[i] = px[i + 1] = px[i + 2] = INK;
    px[i + 3] = alpha;
    if (alpha > 40) {
      const x = (i / 4) % width;
      const y = Math.floor(i / 4 / width);
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
  }
  if (right < left) throw new Error("blank logo");
  context.putImageData(frame, 0, 0);

  const cropped = document.createElement("canvas");
  cropped.width = right - left + 1;
  cropped.height = bottom - top + 1;
  const output = cropped.getContext("2d");
  if (!output) throw new Error("canvas unavailable");
  output.drawImage(canvas, -left, -top);
  const grey = cropped.toDataURL();
  output.clearRect(0, 0, cropped.width, cropped.height);
  output.drawImage(image, -left, -top, width, height);
  return {
    grey,
    colored: cropped.toDataURL(),
    background: a < 20 ? undefined : `rgb(${r} ${g} ${b})`,
  };
}
