const SOFT_WHITE_HEX = '#F4F2E8';

export function resolveSwatchHex(hex: string): string {
  const trimmed = hex.trim();
  const lower = trimmed.toLowerCase();
  if (lower === '#fff' || lower === '#ffffff') {
    return SOFT_WHITE_HEX;
  }
  return trimmed;
}

export function isPaleSwatchHex(hex: string): boolean {
  const resolved = resolveSwatchHex(hex).replace('#', '');
  const full =
    resolved.length === 3
      ? resolved
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : resolved;

  if (!/^[0-9a-fA-F]{6}$/.test(full)) {
    return false;
  }

  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

  return luminance >= 0.78;
}
