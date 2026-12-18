import { notFound } from "next/navigation";
import { allCardKeys, cardFor } from "@/lib/og-cards";
import { renderOgImage } from "@/lib/og";

/* The segment carries the ".png" so the static export writes real
   og/<key>.png files, which GitHub Pages serves as image/png. */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return allCardKeys().map((key) => ({ card: `${key}.png` }));
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ card: string }> },
) {
  const { card } = await params;
  const spec = cardFor(card.replace(/\.png$/, ""));
  if (!spec) notFound();
  return renderOgImage(spec);
}
