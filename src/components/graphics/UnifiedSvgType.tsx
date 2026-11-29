import React, { useMemo } from 'react';

export interface UnifiedGlyph {
  width: number;
  d: string;
}

/**
 * Single-piece unified geometric grotesque SVG glyphs (cap-height 120, y = 0..120).
 * Every letterform is constructed as ONE unbroken non-overlapping outer contour
 * (with strictly interior evenodd counter subpaths only for enclosed apertures such as
 * A, B, D, O, P, Q, R, a, 0, 4, 6, 8, 9). Zero intersecting stems or overlapping paths.
 */
export const UNIFIED_GLYPHS: Record<string, UnifiedGlyph> = {
  A: {
    width: 74,
    d: 'M 26 0 H 48 L 74 120 H 52 L 45.5 92 H 28.5 L 22 120 H 0 Z M 37 25 L 31.5 75 H 42.5 Z',
  },
  a: {
    width: 66,
    d: 'M 48 36 H 66 V 120 H 48 V 107 C 42 116 36 120 28 120 C 11 120 0 103 0 77 C 0 51 11 34 28 34 C 36 34 42 38 48 47 V 36 Z M 33 51 C 43 51 48 61 48 77 C 48 93 43 103 33 103 C 23 103 18 93 18 77 C 18 61 23 51 33 51 Z',
  },
  B: {
    width: 72,
    d: 'M 0 0 H 39 C 57 0 68 10 68 29 C 68 43 61 52 50 56 C 63 60 72 70 72 87 C 72 108 60 120 40 120 H 0 Z M 20 18 V 49 H 37 C 45 49 49 43 49 33 C 49 23 45 18 37 18 Z M 20 66 V 102 H 39 C 48 102 52 96 52 84 C 52 72 48 66 39 66 Z',
  },
  C: {
    width: 74,
    d: 'M 39 0 C 61 0 73 14 74 39 H 54 C 53 24 48 18 39 18 C 25 18 20 31 20 60 C 20 89 25 102 39 102 C 48 102 53 96 54 81 H 74 C 73 106 61 120 39 120 C 13 120 0 101 0 60 C 0 19 13 0 39 0 Z',
  },
  D: {
    width: 74,
    d: 'M 0 0 H 34 C 60 0 74 18 74 60 C 74 102 60 120 34 120 H 0 Z M 20 18 V 102 H 33 C 48 102 54 90 54 60 C 54 30 48 18 33 18 Z',
  },
  E: {
    width: 62,
    d: 'M 0 0 H 62 V 18 H 20 V 50 H 54 V 68 H 20 V 102 H 62 V 120 H 0 Z',
  },
  F: {
    width: 60,
    d: 'M 0 0 H 60 V 18 H 20 V 51 H 52 V 69 H 20 V 120 H 0 Z',
  },
  G: {
    width: 76,
    d: 'M 40 0 C 62 0 74 13 75 37 H 55 C 54 24 49 18 40 18 C 26 18 20 31 20 60 C 20 89 26 102 40 102 C 51 102 57 94 57 76 H 39 V 59 H 76 V 120 H 60 L 58 106 C 53 115 46 120 36 120 C 12 120 0 101 0 60 C 0 19 13 0 40 0 Z',
  },
  H: {
    width: 72,
    d: 'M 0 0 H 20 V 50 H 52 V 0 H 72 V 120 H 52 V 68 H 20 V 120 H 0 Z',
  },
  I: {
    width: 22,
    d: 'M 0 0 H 22 V 120 H 0 Z',
  },
  J: {
    width: 62,
    d: 'M 42 0 H 62 V 82 C 62 108 50 120 30 120 C 11 120 0 108 0 85 H 20 C 20 96 24 102 31 102 C 39 102 42 96 42 82 Z',
  },
  K: {
    width: 72,
    d: 'M 0 0 H 20 V 50 L 48 0 H 72 L 42 52 L 72 120 H 49 L 29 72 L 20 86 V 120 H 0 Z',
  },
  L: {
    width: 58,
    d: 'M 0 0 H 20 V 102 H 58 V 120 H 0 Z',
  },
  M: {
    width: 90,
    d: 'M 0 120 V 0 H 23 L 45 74 L 67 0 H 90 V 120 H 71 V 34 L 52 98 H 38 L 19 34 V 120 Z',
  },
  N: {
    width: 74,
    d: 'M 0 120 V 0 H 20 L 54 72 V 0 H 74 V 120 H 54 L 20 48 V 120 Z',
  },
  O: {
    width: 78,
    d: 'M 39 0 C 65 0 78 19 78 60 C 78 101 65 120 39 120 C 13 120 0 101 0 60 C 0 19 13 0 39 0 Z M 39 18 C 25 18 20 31 20 60 C 20 89 25 102 39 102 C 53 102 58 89 58 60 C 58 31 53 18 39 18 Z',
  },
  P: {
    width: 68,
    d: 'M 0 0 H 39 C 58 0 68 12 68 35 C 68 58 58 70 39 70 H 20 V 120 H 0 Z M 20 18 V 52 H 37 C 45 52 49 46 49 35 C 49 24 45 18 37 18 Z',
  },
  Q: {
    width: 78,
    d: 'M 39 0 C 65 0 78 19 78 60 C 78 86 73 103 61 112 L 74 126 H 53 L 45 119 C 43 120 41 120 39 120 C 13 120 0 101 0 60 C 0 19 13 0 39 0 Z M 39 18 C 25 18 20 31 20 60 C 20 89 25 102 39 102 C 53 102 58 89 58 60 C 58 31 53 18 39 18 Z',
  },
  R: {
    width: 70,
    d: 'M 0 0 H 40 C 59 0 70 11 70 33 C 70 50 61 61 48 65 L 70 120 H 47 L 28 69 H 20 V 120 H 0 Z M 20 18 V 49 H 38 C 46 49 50 43 50 33 C 50 23 46 18 38 18 Z',
  },
  S: {
    width: 68,
    d: 'M 34 0 C 54 0 66 12 66 33 H 47 C 47 22 42 17 33 17 C 24 17 20 22 20 30 C 20 38 25 42 36 46 L 45 49 C 61 54 68 64 68 83 C 68 107 55 120 34 120 C 12 120 0 107 0 85 H 20 C 20 97 25 103 35 103 C 44 103 48 97 48 86 C 48 76 43 72 32 68 L 23 65 C 8 60 2 49 2 32 C 2 12 14 0 34 0 Z',
  },
  T: {
    width: 68,
    d: 'M 0 0 H 68 V 18 H 44 V 120 H 24 V 18 H 0 Z',
  },
  U: {
    width: 72,
    d: 'M 0 0 H 20 V 78 C 20 96 25 102 36 102 C 47 102 52 96 52 78 V 0 H 72 V 79 C 72 108 59 120 36 120 C 13 120 0 108 0 79 Z',
  },
  V: {
    width: 74,
    d: 'M 0 0 H 22 L 37 84 L 52 0 H 74 L 48 120 H 26 Z',
  },
  W: {
    width: 112,
    d: 'M 0 0 H 21 L 34 82 L 48 0 H 64 L 78 82 L 91 0 H 112 L 90 120 H 68 L 56 46 L 44 120 H 22 Z',
  },
  X: {
    width: 74,
    d: 'M 0 0 H 23 L 37 42 L 51 0 H 74 L 49 58 L 74 120 H 51 L 37 76 L 23 120 H 0 L 25 58 Z',
  },
  Y: {
    width: 72,
    d: 'M 0 0 H 23 L 36 52 L 49 0 H 72 L 46 72 V 120 H 26 V 72 Z',
  },
  Z: {
    width: 68,
    d: 'M 0 0 H 68 V 18 L 24 102 H 68 V 120 H 0 V 102 L 44 18 H 0 Z',
  },
  '0': {
    width: 70,
    d: 'M 35 0 C 58 0 70 19 70 60 C 70 101 58 120 35 120 C 12 120 0 101 0 60 C 0 19 12 0 35 0 Z M 35 18 C 23 18 19 31 19 60 C 19 89 23 102 35 102 C 47 102 51 89 51 60 C 51 31 47 18 35 18 Z',
  },
  '1': {
    width: 48,
    d: 'M 24 0 H 44 V 120 H 24 V 28 L 4 38 V 20 L 24 0 Z',
  },
  '2': {
    width: 66,
    d: 'M 33 0 C 53 0 65 13 65 34 C 65 51 57 62 41 77 L 23 94 V 102 H 66 V 120 H 0 V 96 L 28 69 C 40 57 45 48 45 36 C 45 24 40 18 32 18 C 23 18 19 25 19 38 H 0 C 0 14 13 0 33 0 Z',
  },
  '3': {
    width: 66,
    d: 'M 33 0 C 52 0 64 11 64 31 C 64 45 57 54 46 58 C 58 62 66 72 66 88 C 66 109 53 120 33 120 C 12 120 0 108 0 87 H 19 C 19 97 24 103 33 103 C 42 103 47 97 47 86 C 47 75 41 68 30 68 H 23 V 51 H 30 C 40 51 45 45 45 34 C 45 23 40 18 32 18 C 24 18 20 23 20 33 H 2 C 2 12 14 0 33 0 Z',
  },
  '4': {
    width: 70,
    d: 'M 36 0 H 56 V 76 H 70 V 94 H 56 V 120 H 36 V 94 H 0 V 74 Z M 36 28 L 16 76 H 36 Z',
  },
  '5': {
    width: 66,
    d: 'M 6 0 H 62 V 18 H 24 L 22 46 C 26 42 32 40 38 40 C 56 40 66 54 66 79 C 66 106 54 120 33 120 C 13 120 0 107 0 86 H 19 C 19 97 24 103 33 103 C 42 103 47 95 47 80 C 47 65 42 57 33 57 C 26 57 22 60 19 66 H 2 Z',
  },
  '6': {
    width: 68,
    d: 'M 37 0 C 55 0 65 11 66 29 H 47 C 46 21 43 17 36 17 C 24 17 19 30 19 54 C 24 47 31 44 39 44 C 57 44 68 58 68 82 C 68 107 55 120 34 120 C 12 120 0 103 0 63 C 0 19 13 0 37 0 Z M 34 61 C 24 61 19 69 19 82 C 19 95 24 103 34 103 C 44 103 49 95 49 82 C 49 69 44 61 34 61 Z',
  },
  '7': {
    width: 64,
    d: 'M 0 0 H 64 V 18 L 32 120 H 11 L 43 18 H 0 Z',
  },
  '8': {
    width: 68,
    d: 'M 34 0 C 53 0 64 11 64 30 C 64 43 58 52 48 56 C 60 61 68 71 68 87 C 68 108 55 120 34 120 C 13 120 0 108 0 87 C 0 71 8 61 20 56 C 10 52 4 43 4 30 C 4 11 15 0 34 0 Z M 34 17 C 26 17 22 22 22 32 C 22 42 26 48 34 48 C 42 48 46 42 46 32 C 46 22 42 17 34 17 Z M 34 65 C 24 65 19 72 19 85 C 19 97 24 103 34 103 C 44 103 49 97 49 85 C 49 72 44 65 34 65 Z',
  },
  '9': {
    width: 68,
    d: 'M 34 0 C 56 0 68 17 68 57 C 68 101 55 120 31 120 C 13 120 3 109 2 91 H 21 C 22 99 25 103 32 103 C 44 103 49 90 49 66 C 44 73 37 76 29 76 C 11 76 0 62 0 38 C 0 13 13 0 34 0 Z M 34 17 C 24 17 19 25 19 38 C 19 51 24 59 34 59 C 44 59 49 51 49 38 C 49 25 44 17 34 17 Z',
  },
  '.': {
    width: 22,
    d: 'M 0 98 H 22 V 120 H 0 Z',
  },
  '·': {
    width: 20,
    d: 'M 10 50 C 16 50 20 54 20 60 C 20 66 16 70 10 70 C 4 70 0 66 0 60 C 0 54 4 50 10 50 Z',
  },
  '+': {
    width: 58,
    d: 'M 21 28 H 37 V 52 H 58 V 68 H 37 V 92 H 21 V 68 H 0 V 52 H 21 Z',
  },
  '-': {
    width: 42,
    d: 'M 0 52 H 42 V 68 H 0 Z',
  },
  '—': {
    width: 72,
    d: 'M 0 52 H 72 V 68 H 0 Z',
  },
  '/': {
    width: 50,
    d: 'M 32 0 H 50 L 18 120 H 0 Z',
  },
};

const GLYPH_EM_HEIGHT = 120;

const fmt = (n: number): string => {
  const rounded = Math.round(n * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : String(rounded);
};

/**
 * Translates and scales an absolute SVG path (M, L, H, V, C, Z) directly into target
 * viewport coordinates so multiple glyphs can be merged into ONE compound <path> element.
 */
function transformGlyphPath(
  d: string,
  offsetX: number,
  offsetY: number,
  scale: number
): string {
  const tokens = d.match(/[MLHVCZ]|-?\d*\.?\d+/g);
  if (!tokens) return '';

  const out: string[] = [];
  let i = 0;

  while (i < tokens.length) {
    const cmd = tokens[i++];
    if (cmd === 'M' || cmd === 'L') {
      const x = Number(tokens[i++]) * scale + offsetX;
      const y = Number(tokens[i++]) * scale + offsetY;
      out.push(`${cmd}${fmt(x)} ${fmt(y)}`);
    } else if (cmd === 'H') {
      const x = Number(tokens[i++]) * scale + offsetX;
      out.push(`H${fmt(x)}`);
    } else if (cmd === 'V') {
      const y = Number(tokens[i++]) * scale + offsetY;
      out.push(`V${fmt(y)}`);
    } else if (cmd === 'C') {
      const x1 = Number(tokens[i++]) * scale + offsetX;
      const y1 = Number(tokens[i++]) * scale + offsetY;
      const x2 = Number(tokens[i++]) * scale + offsetX;
      const y2 = Number(tokens[i++]) * scale + offsetY;
      const x = Number(tokens[i++]) * scale + offsetX;
      const y = Number(tokens[i++]) * scale + offsetY;
      out.push(`C${fmt(x1)} ${fmt(y1)} ${fmt(x2)} ${fmt(y2)} ${fmt(x)} ${fmt(y)}`);
    } else if (cmd === 'Z') {
      out.push('Z');
    }
  }

  return out.join('');
}

export interface CompoundTextOptions {
  /** Anchor x position (left edge for align='left', center for align='center', right for align='right'). */
  x?: number;
  /** Top edge y position of the first line's cap height. */
  y?: number;
  /** Cap height in SVG user units. Defaults to 120. */
  capHeight?: number;
  /** Gap between glyphs in 120-unit em-space. Defaults to 10. */
  letterGap?: number;
  /** Space character width in 120-unit em-space. Defaults to 36. */
  wordGap?: number;
  /** Distance between line tops in SVG user units (for multi-line arrays). */
  lineHeight?: number;
  /** Horizontal alignment relative to x. Defaults to 'left'. */
  align?: 'left' | 'center' | 'right';
}

export interface CompoundTextResult {
  d: string;
  width: number;
  height: number;
}

function measureLineEmWidth(
  line: string,
  letterGap: number,
  wordGap: number
): number {
  let width = 0;
  let prevWasGlyph = false;

  for (const ch of line) {
    if (ch === ' ') {
      width += wordGap;
      prevWasGlyph = false;
      continue;
    }
    const glyph = UNIFIED_GLYPHS[ch] ?? UNIFIED_GLYPHS[ch.toUpperCase()];
    if (!glyph) continue;
    if (prevWasGlyph) width += letterGap;
    width += glyph.width;
    prevWasGlyph = true;
  }

  return width;
}

/**
 * Compiles one or more lines of text into a SINGLE unified compound SVG path (`d`),
 * eliminating per-glyph DOM nodes, <text> font-overlap seams, and nested <g> transforms.
 */
export function buildCompoundTextPath(
  text: string | string[],
  options: CompoundTextOptions = {}
): CompoundTextResult {
  const {
    x = 0,
    y = 0,
    capHeight = GLYPH_EM_HEIGHT,
    letterGap = 10,
    wordGap = 36,
    lineHeight = capHeight * 1.28,
    align = 'left',
  } = options;

  const lines = Array.isArray(text) ? text : [text];
  const scale = capHeight / GLYPH_EM_HEIGHT;
  const segments: string[] = [];
  let maxWidth = 0;

  lines.forEach((line, lineIdx) => {
    const emWidth = measureLineEmWidth(line, letterGap, wordGap);
    const lineWidth = emWidth * scale;
    if (lineWidth > maxWidth) maxWidth = lineWidth;

    let cursorEmX = 0;
    const lineOriginX =
      align === 'center'
        ? x - lineWidth / 2
        : align === 'right'
          ? x - lineWidth
          : x;
    const lineOriginY = y + lineIdx * lineHeight;
    let prevWasGlyph = false;

    for (const ch of line) {
      if (ch === ' ') {
        cursorEmX += wordGap;
        prevWasGlyph = false;
        continue;
      }
      const glyph = UNIFIED_GLYPHS[ch] ?? UNIFIED_GLYPHS[ch.toUpperCase()];
      if (!glyph) continue;
      if (prevWasGlyph) cursorEmX += letterGap;

      segments.push(
        transformGlyphPath(
          glyph.d,
          lineOriginX + cursorEmX * scale,
          lineOriginY,
          scale
        )
      );
      cursorEmX += glyph.width;
      prevWasGlyph = true;
    }
  });

  return {
    d: segments.join(' '),
    width: maxWidth,
    height: lines.length > 0 ? capHeight + (lines.length - 1) * lineHeight : 0,
  };
}

export interface CompoundSvgTextProps
  extends CompoundTextOptions,
    Omit<React.SVGProps<SVGPathElement>, 'd' | 'x' | 'y' | 'capHeight'> {
  text: string | string[];
}

/**
 * Renders an entire inline SVG word or headline lockup as ONE single compound `<path>`
 * with `fillRule="evenodd"` and zero overlapping glyph strokes.
 */
export const CompoundSvgText: React.FC<CompoundSvgTextProps> = ({
  text,
  x = 0,
  y = 0,
  capHeight = 24,
  letterGap = 10,
  wordGap = 36,
  lineHeight,
  align = 'left',
  fillRule = 'evenodd',
  ...pathProps
}) => {
  const key = Array.isArray(text) ? text.join('\n') : text;
  const { d } = useMemo(
    () =>
      buildCompoundTextPath(text, {
        x,
        y,
        capHeight,
        letterGap,
        wordGap,
        lineHeight,
        align,
      }),
    [key, x, y, capHeight, letterGap, wordGap, lineHeight, align]
  );

  return <path d={d} fillRule={fillRule} {...pathProps} />;
};
