/**
 * Color Utility Functions
 *
 * Generates full color palettes from single hex colors for Tailwind CSS.
 * Based on color science principles for accessible, eye-friendly designs.
 */

type ColorScale = {
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
  950: string;
};

/**
 * Convert hex to HSL
 */
function hexToHSL(hex: string): { h: number; s: number; l: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) {
    throw new Error(`Invalid hex color: ${hex}`);
  }

  let r = parseInt(result[1], 16) / 255;
  let g = parseInt(result[2], 16) / 255;
  let b = parseInt(result[3], 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        break;
      case g:
        h = ((b - r) / d + 2) / 6;
        break;
      case b:
        h = ((r - g) / d + 4) / 6;
        break;
    }
  }

  return { h: h * 360, s: s * 100, l: l * 100 };
}

/**
 * Convert HSL to hex
 */
function hslToHex(h: number, s: number, l: number): string {
  s /= 100;
  l /= 100;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color)
      .toString(16)
      .padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

/**
 * Generate a full color scale from a base color
 * Uses perceptually uniform lightness distribution
 */
export function generateColorScale(baseHex: string): ColorScale {
  const { h, s } = hexToHSL(baseHex);

  // Lightness values designed for good contrast and readability
  // These create a balanced scale that works well in both light and dark modes
  const lightnessScale = {
    50: 97,
    100: 94,
    200: 86,
    300: 74,
    400: 60,
    500: 48,
    600: 40,
    700: 32,
    800: 24,
    900: 18,
    950: 10,
  };

  // Slightly reduce saturation for very light and very dark shades
  // This improves readability and reduces eye strain
  const saturationAdjust = (lightness: number): number => {
    if (lightness > 90) return Math.max(s * 0.3, 10);
    if (lightness > 80) return Math.max(s * 0.5, 15);
    if (lightness < 20) return Math.max(s * 0.7, 20);
    if (lightness < 15) return Math.max(s * 0.6, 15);
    return s;
  };

  const scale = {} as ColorScale;
  for (const [key, lightness] of Object.entries(lightnessScale)) {
    const adjustedSat = saturationAdjust(lightness);
    scale[key as unknown as keyof ColorScale] = hslToHex(h, adjustedSat, lightness);
  }

  return scale;
}

/**
 * Generate a desaturated version of a color for dark mode
 * Reduces saturation by ~20% to prevent optical vibration on dark backgrounds
 */
export function desaturateForDarkMode(hex: string, amount: number = 20): string {
  const { h, s, l } = hexToHSL(hex);
  return hslToHex(h, Math.max(s - amount, 0), l);
}

/**
 * Check if a color provides sufficient contrast against a background
 * Returns the contrast ratio (WCAG requires 4.5:1 for normal text, 3:1 for large text)
 */
export function getContrastRatio(foreground: string, background: string): number {
  const getLuminance = (hex: string): number => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!result) return 0;

    const [r, g, b] = [
      parseInt(result[1], 16) / 255,
      parseInt(result[2], 16) / 255,
      parseInt(result[3], 16) / 255,
    ].map((c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));

    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };

  const l1 = getLuminance(foreground);
  const l2 = getLuminance(background);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);

  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Pre-defined eye-friendly color palettes for long-form reading
 * Based on research for reduced eye strain and better focus
 */
export const readingOptimizedColors = {
  // Light mode backgrounds - slightly warm off-white reduces glare
  light: {
    background: '#fafaf9',      // Warm off-white (stone-50)
    backgroundAlt: '#f5f5f4',   // Slightly darker for sections
    surface: '#ffffff',          // Pure white for cards
    text: '#1c1917',            // Warm dark gray (not pure black)
    textMuted: '#57534e',       // Stone-600 for secondary text
    textSubtle: '#78716c',      // Stone-500 for hints
    border: '#e7e5e4',          // Stone-200
    borderHover: '#d6d3d1',     // Stone-300
  },
  // Dark mode - avoiding pure black for reduced eye strain
  dark: {
    background: '#0c0a09',      // Very dark warm gray (stone-950)
    backgroundAlt: '#1c1917',   // Stone-900 for sections
    surface: '#292524',          // Stone-800 for cards
    text: '#e7e5e4',            // Stone-200 (not pure white)
    textMuted: '#a8a29e',       // Stone-400 for secondary text
    textSubtle: '#78716c',      // Stone-500 for hints
    border: '#44403c',          // Stone-700
    borderHover: '#57534e',     // Stone-600
  },
};
