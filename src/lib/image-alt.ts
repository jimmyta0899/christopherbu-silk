// Author: silk WorkBuddy — 2026-12-15
// Shared alt-text derivation for couture and RTW galleries (v166 image-alt baseline).
// Derived from data fields only (look.name / season.name / index / total), so renaming
// an image file does not drop the alt, and changing a look or season name updates it.

export function coutureImageAlt(
  look: { name: string },
  index?: number,
  total?: number,
): string {
  const base = `${look.name} — Christopher Bu couture gown in premium mulberry silk, atelier design inspiration`;
  if (typeof index === "number" && typeof total === "number") {
    return `${base}, look ${index + 1} of ${total}`;
  }
  return base;
}

export function rtwLookAlt(
  season: { name: string },
  index: number,
  total: number,
): string {
  return `${season.name} runway look ${index + 1} of ${total} — Christopher Bu silk ready-to-wear collection`;
}
