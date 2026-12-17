import { useEffect, useState } from "react";

export type LogoPictures = {
  /** Cropped to the artwork. Missing when the picture could not be converted: show the coloured one then. */
  grey?: string;
  colored: string;
  background?: string;
};

let worker: Worker | undefined;

/** Going through every pixel of every logo froze the page, so it happens beside it. */
const recolour = (image: ImageBitmap) =>
  new Promise<LogoPictures | undefined>((resolve, reject) => {
    worker ??= new Worker(new URL("./monochrome-logo.worker.ts", import.meta.url));
    const failed = (event: ErrorEvent) => {
      // Not used again: a worker that did not load never answers.
      worker = undefined;
      reject(event);
    };
    worker.addEventListener("error", failed, { once: true });
    const { port1, port2 } = new MessageChannel();
    port1.onmessage = ({ data }) => {
      port1.close();
      resolve(data);
    };
    worker.postMessage(image, [image, port2]);
  });

const converted = new Map<string, Promise<LogoPictures>>();

const convert = async (url: string): Promise<LogoPictures> => {
  // The resized file is much smaller. SVG logos have none, so those use the original.
  for (const src of [`/_next/image?url=${encodeURIComponent(url)}&w=640&q=75`, url]) {
    try {
      const image = new window.Image();
      image.src = src;
      await image.decode();
      const pictures = await recolour(await createImageBitmap(image));
      if (pictures) return pictures;
    } catch {}
  }
  return { colored: url };
};

/** Each logo is converted once per page visit, however many cards show it. */
export const useLogoPictures = (url: string) => {
  const [result, setResult] = useState<{ url: string; pictures: LogoPictures }>();

  useEffect(() => {
    let current = true;
    if (!converted.has(url)) converted.set(url, convert(url));
    converted.get(url)!.then((pictures) => current && setResult({ url, pictures }));
    return () => {
      current = false;
    };
  }, [url]);

  return result?.url === url ? result.pictures : undefined;
};
