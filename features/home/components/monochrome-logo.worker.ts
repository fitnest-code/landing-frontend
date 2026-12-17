import type { LogoPictures } from "./monochrome-logo";

const MAX_SIDE = 480;
const INK = 75; // dark grey

type Rgb = [number, number, number];

/** When most of the picture is ink, the logo sits on a filled shape (a disc): returns that fill's colour. */
const findFill = (px: Uint8ClampedArray, inkOf: (i: number) => number): Rgb | undefined => {
  const groups = new Map<number, { count: number; first: Rgb }>();
  let solid = 0;
  for (let i = 0; i < px.length; i += 4) {
    if (inkOf(i) < 128) continue;
    solid++;
    const key = ((px[i] >> 4) << 8) | ((px[i + 1] >> 4) << 4) | (px[i + 2] >> 4);
    const group = groups.get(key);
    if (group) group.count++;
    else groups.set(key, { count: 1, first: [px[i], px[i + 1], px[i + 2]] });
  }
  if (solid < (px.length / 4) * 0.6) return undefined;
  const largest = [...groups.values()].reduce((a, b) => (b.count > a.count ? b : a));
  return largest.count > solid * 0.4 ? largest.first : undefined;
};

/**
 * Redraws a logo as dark grey on transparent, cropped to its artwork. Gym logos come on white,
 * black or coloured backgrounds, so "ink" is whatever differs from the top-left pixel
 * (and from the filled shape behind the logo, if there is one).
 * Also returns the same crop in its own colours, with the background it was drawn on.
 */
const toMonochromeLogo = async (image: ImageBitmap): Promise<LogoPictures> => {
  const scale = Math.min(1, MAX_SIDE / Math.max(image.width, image.height));
  const width = Math.max(1, Math.round(image.width * scale));
  const height = Math.max(1, Math.round(image.height * scale));
  const canvas = new OffscreenCanvas(width, height);
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("canvas unavailable");
  context.drawImage(image, 0, 0, width, height);
  const frame = context.getImageData(0, 0, width, height);
  const px = frame.data;
  // Sample inside the edge, which is often anti-aliased.
  const corner = (Math.min(2, height - 1) * width + Math.min(2, width - 1)) * 4;
  const [r, g, b, a] = [px[corner], px[corner + 1], px[corner + 2], px[corner + 3]];

  const differenceFrom = (i: number, [red, green, blue]: Rgb) =>
    Math.max(Math.abs(px[i] - red), Math.abs(px[i + 1] - green), Math.abs(px[i + 2] - blue)) / 255;
  const inkOf = (i: number, fill?: Rgb) => {
    const difference = Math.min(a < 20 ? 1 : differenceFrom(i, [r, g, b]), fill ? differenceFrom(i, fill) : 1);
    return Math.min(1, Math.max(0, (difference - 0.08) * 3)) * px[i + 3];
  };
  const fill = findFill(px, inkOf);

  let left = width, top = height, right = -1, bottom = -1;
  // Some files have a thin frame line around the edge, which is not part of the logo.
  const edge = Math.round(Math.max(width, height) * 0.012);
  for (let i = 0; i < px.length; i += 4) {
    const x = (i / 4) % width;
    const y = Math.floor(i / 4 / width);
    const onEdge = x < edge || y < edge || x >= width - edge || y >= height - edge;
    const alpha = onEdge ? 0 : inkOf(i, fill);
    px[i] = px[i + 1] = px[i + 2] = INK;
    px[i + 3] = alpha;
    if (alpha > 40) {
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
  }
  if (right < left) throw new Error("blank logo");
  context.putImageData(frame, 0, 0);

  const cropped = new OffscreenCanvas(right - left + 1, bottom - top + 1);
  const output = cropped.getContext("2d");
  if (!output) throw new Error("canvas unavailable");
  output.drawImage(canvas, -left, -top);
  const grey = URL.createObjectURL(await cropped.convertToBlob());
  output.clearRect(0, 0, cropped.width, cropped.height);
  output.drawImage(image, -left, -top, width, height);
  return {
    grey,
    colored: URL.createObjectURL(await cropped.convertToBlob()),
    background: a < 20 ? undefined : `rgb(${r} ${g} ${b})`,
  };
};

/** Answers on the port that came with the picture; nothing when the logo cannot be converted. */
self.onmessage = async ({ data, ports }: MessageEvent<ImageBitmap>) => {
  ports[0].postMessage(await toMonochromeLogo(data).catch(() => undefined));
  data.close();
};
