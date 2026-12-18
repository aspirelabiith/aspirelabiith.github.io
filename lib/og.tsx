import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { SITE_CONFIG } from "./constants";

/** Social cards are rendered once at build time (static export). */
export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const asset = (name: string) =>
  readFile(join(process.cwd(), "assets/og", name));

const COLORS = {
  background: "#f6f7f6",
  foreground: "#1e252c",
  muted: "#5b6670",
  primary: "#2867a8",
};

/** Smaller type for longer titles so they stay within three lines. */
function titleSize(title: string): number {
  if (title.length <= 30) return 76;
  if (title.length <= 70) return 60;
  if (title.length <= 120) return 48;
  return 40;
}

/** Title lines whose capitalised words start with an accent-coloured letter. */
function AcronymTitle({ lines }: { lines: string[] }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        fontSize: 60,
        fontWeight: 400,
        lineHeight: 1.08,
      }}
    >
      {lines.map((line) => (
        <div key={line} style={{ display: "flex" }}>
          {line.split(" ").map((word, i) => (
            <div key={i} style={{ display: "flex", marginRight: "0.25em" }}>
              {/^[A-Z]/.test(word) ? (
                <>
                  <span style={{ color: COLORS.primary }}>{word[0]}</span>
                  <span>{word.slice(1)}</span>
                </>
              ) : (
                word
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

/** Deterministic pseudo-random numbers, so every build draws the same art. */
function prng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

/**
 * Faint circuit-style dot art behind the card, echoing the logo: dense at
 * the top right and fading out towards the bottom left.
 */
function dotArtSvg(): string {
  const { width, height } = OG_SIZE;
  const step = 30;
  const rand = prng(7);
  const shapes: string[] = [];
  for (let y = step / 2; y < height; y += step) {
    for (let x = step / 2; x < width; x += step) {
      // 1 at the top-right corner, 0 beyond about two thirds of the card.
      const d = Math.hypot((width - x) / width, y / height) / 0.675;
      const strength = Math.max(0, 1 - d);
      if (strength === 0 || rand() > strength * 1.4) continue;
      const alpha = (0.07 + 0.3 * strength).toFixed(2);
      const accent = rand() < 0.3;
      const color = accent ? COLORS.primary : COLORS.foreground;
      const r = (2 + rand() * 3.5 * strength + 1).toFixed(1);
      if (rand() < 0.35 * strength) {
        const horizontal = rand() < 0.5;
        const x2 = horizontal ? x + step : x;
        const y2 = horizontal ? y : y + step;
        shapes.push(
          `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-opacity="${alpha}" stroke-width="3" stroke-linecap="round"/>`,
        );
      }
      shapes.push(
        `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" fill-opacity="${alpha}"/>`,
      );
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">${shapes.join("")}</svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

const DOT_ART = dotArtSvg();

/** A public/ image as a PNG data URL: Satori cannot decode WebP. */
async function figureDataUrl(path: string): Promise<string> {
  const png = await sharp(join(process.cwd(), "public", path))
    .resize(760, 900, { fit: "inside", withoutEnlargement: true })
    .png()
    .toBuffer();
  return `data:image/png;base64,${png.toString("base64")}`;
}

export async function renderOgImage({
  eyebrow,
  title,
  subtitle,
  acronymLines,
  figure,
}: {
  /** Small label above the title, e.g. the section name. */
  eyebrow: string;
  title: string;
  subtitle?: string;
  acronymLines?: string[];
  /** Path under public/ of an image shown in a panel on the right. */
  figure?: string;
}) {
  const [regular, bold, logo] = await Promise.all([
    asset("figtree-400.ttf"),
    asset("figtree-700.ttf"),
    asset("logo.png"),
  ]);
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  const figureSrc = figure && (await figureDataUrl(figure));
  const fit = (size: number) => (figureSrc ? Math.round(size * 0.82) : size);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        padding: "64px 72px",
        background: COLORS.background,
        color: COLORS.foreground,
        fontFamily: "Figtree",
        borderTop: `14px solid ${COLORS.primary}`,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={DOT_ART}
        alt=""
        width={OG_SIZE.width}
        height={OG_SIZE.height}
        style={{ position: "absolute", top: 0, left: 0 }}
      />
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          {!acronymLines && (
            <div
              style={{
                display: "flex",
                fontSize: 30,
                fontWeight: 700,
                color: COLORS.primary,
                letterSpacing: 1,
                textTransform: "uppercase",
                marginBottom: 24,
              }}
            >
              {eyebrow}
            </div>
          )}
          {acronymLines ? (
            <AcronymTitle lines={acronymLines} />
          ) : (
            <div
              style={{
                display: "flex",
                fontSize: fit(titleSize(title)),
                fontWeight: 700,
                lineHeight: 1.15,
                maxHeight: 290,
                overflow: "hidden",
              }}
            >
              {title}
            </div>
          )}
          {subtitle && (
            <div
              style={{
                display: "flex",
                fontSize: 30,
                color: COLORS.muted,
                marginTop: 24,
                lineHeight: 1.3,
                maxHeight: 80,
                overflow: "hidden",
              }}
            >
              {subtitle}
            </div>
          )}
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={88} height={88} alt="" />
          <div
            style={{ display: "flex", flexDirection: "column", marginLeft: 24 }}
          >
            <div style={{ display: "flex", fontSize: 34, fontWeight: 700 }}>
              {SITE_CONFIG.name}
            </div>
            <div style={{ display: "flex", fontSize: 24, color: COLORS.muted }}>
              {figureSrc
                ? `Dept. of AI, ${SITE_CONFIG.institution}`
                : `${SITE_CONFIG.department}, ${SITE_CONFIG.institution}`}
            </div>
          </div>
        </div>
      </div>
      {figureSrc && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 420,
            marginLeft: 48,
            padding: 20,
            background: "#ffffff",
            borderRadius: 20,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={figureSrc}
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </div>
      )}
    </div>,
    {
      ...OG_SIZE,
      fonts: [
        { name: "Figtree", data: regular, weight: 400, style: "normal" },
        { name: "Figtree", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
