import { NextResponse } from "next/server";

import { readBrandingAsset } from "@/lib/media/store";

/**
 * Serves uploaded branding assets.
 *
 * Uploads live outside `public/` (see `lib/media/store.ts`), so this route is
 * the only way to read one. It sets the `Content-Type` itself from the stored
 * extension and pins `nosniff`, so a file can never be re-interpreted as HTML
 * or script no matter what it contains. `Content-Disposition: inline` with an
 * explicit filename stops a crafted name from driving a download prompt.
 *
 * Public on purpose — a logo and a favicon are shown to every visitor.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ filename: string }> },
) {
  const { filename } = await params;
  const asset = await readBrandingAsset(filename);

  if (!asset) {
    return new NextResponse("Not found", { status: 404 });
  }

  return new NextResponse(new Uint8Array(asset.body), {
    status: 200,
    headers: {
      "Content-Type": asset.contentType,
      "Content-Length": String(asset.body.byteLength),
      "X-Content-Type-Options": "nosniff",
      "Content-Disposition": `inline; filename="${filename}"`,
      // Filenames are content-addressed by random id and never reused, so the
      // bytes behind a URL cannot change.
      "Cache-Control": "public, max-age=31536000, immutable",
      "Cross-Origin-Resource-Policy": "same-origin",
    },
  });
}
