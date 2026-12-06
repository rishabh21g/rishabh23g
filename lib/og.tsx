import { readFile } from "node:fs/promises";
import { join } from "node:path";

/*
 * Shared pieces for the generated social cards (Open Graph + Twitter).
 * Same look as the site: the sky gradient, Lora semibold italic for headlines,
 * Hanken Grotesk for text. Fonts are static TTFs in assets/fonts (OFL), because
 * next/og can't read the variable fonts next/font serves.
 */

export const OG_SIZE = { width: 1200, height: 630 };

const font = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));

export async function ogFonts() {
  const [lora, hanken, hankenMedium] = await Promise.all([
    font("Lora-SemiBoldItalic.ttf"),
    font("HankenGrotesk-Regular.ttf"),
    font("HankenGrotesk-Medium.ttf"),
  ]);
  return [
    { name: "Lora", data: lora, weight: 600 as const, style: "italic" as const },
    { name: "Hanken", data: hanken, weight: 400 as const, style: "normal" as const },
    { name: "Hanken", data: hankenMedium, weight: 500 as const, style: "normal" as const },
  ];
}

/** The square, full-body photo as a data URL. */
export async function ogAvatar() {
  const data = await readFile(join(process.cwd(), "public/avatar.jpg"), "base64");
  return `data:image/jpeg;base64,${data}`;
}

export const SKY = {
  backgroundImage:
    "radial-gradient(60% 50% at 50% 0%, rgba(255,255,255,0.12), transparent), linear-gradient(180deg, #00046a 0%, #1818eb 100%)",
  color: "white",
  fontFamily: "Hanken",
} as const;

/** Faint 1px grid, like the hero. */
export function OgGrid() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    />
  );
}
