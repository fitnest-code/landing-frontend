import "server-only";

type ImageContext = { params: Promise<{ fileId: string }> };

/** Serves a picture from the first address that has it. */
export const imageRoute =
  (...sources: string[]) =>
  async (_request: Request, { params }: ImageContext) => {
    const { fileId } = await params;
    if (!/^[1-9][0-9]{0,18}$/.test(fileId)) return new Response(null, { status: 404 });

    let status = 404;
    for (const source of sources) {
      try {
        const image = await fetch(`${source}/${fileId}`, {
          next: { revalidate: 86400 },
          signal: AbortSignal.timeout(20_000),
        });
        const type = image.headers.get("content-type") ?? "";
        if (image.ok && type.startsWith("image/")) {
          return new Response(image.body, {
            headers: {
              "Content-Type": type,
              "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
              "X-Content-Type-Options": "nosniff",
              // An SVG opened on its own could otherwise run scripts as this website.
              "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
            },
          });
        }
        if (image.status !== 404) status = 502;
      } catch {
        status = 502;
      }
    }
    return new Response(null, { status });
  };
