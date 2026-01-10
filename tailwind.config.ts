import type { Config } from 'tailwindcss';

/**
 * Color Configuration
 *
 * Brand colors are defined here to avoid module resolution issues with Turbopack.
 * To change colors, edit the values below.
 *
 * See brand.config.ts for the full configuration including theme backgrounds.
 */
const brandColors = {
  // New color palette
  background: "#1A1A1A",    // Rich black
  primaryText: "#F0F0F0",   // Off-white (for titles)
  link: "#004D61",          // Dark teal (Accent 1 - main link color)
  linkHover: "#822659",     // Deep ruby (Accent 2 - link hover)
  button: "#004D61",        // Dark teal (Button/CTA)
  buttonHover: "#006680",   // Lighter teal for hover

  // Theme colors (dark theme only - single theme site)
  dark: {
    background: "#1A1A1A",
    backgroundAlt: "#222222",
    surface: "#252525",
    text: "#F0F0F0",        // Off-white for titles
    textMuted: "#B8B8B8",   // Slightly dimmer for body text
    textSubtle: "#888888",  // More subtle text
    border: "#333333",
    borderHover: "#444444",
  },

  // Light mode (keep for compatibility, matches dark)
  light: {
    background: "#1A1A1A",
    backgroundAlt: "#222222",
    surface: "#252525",
    text: "#F0F0F0",
    textMuted: "#B8B8B8",
    textSubtle: "#888888",
    border: "#333333",
    borderHover: "#444444",
  },

  // Code blocks
  code: {
    background: "#1e1e2e",
    text: "#cdd6f4",
    comment: "#6c7086",
    keyword: "#cba6f7",
    string: "#a6e3a1",
    function: "#89b4fa",
    variable: "#f5e0dc",
  },
};

/**
 * Generate a full color scale from a base hex color
 */
function generateColorScale(baseHex: string) {
  // Convert hex to HSL
  const hexToHSL = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!result) return { h: 0, s: 0, l: 50 };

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
        case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
        case g: h = ((b - r) / d + 2) / 6; break;
        case b: h = ((r - g) / d + 4) / 6; break;
      }
    }

    return { h: h * 360, s: s * 100, l: l * 100 };
  };

  // Convert HSL to hex
  const hslToHex = (h: number, s: number, l: number) => {
    s /= 100;
    l /= 100;
    const a = s * Math.min(l, 1 - l);
    const f = (n: number) => {
      const k = (n + h / 30) % 12;
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * color).toString(16).padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`;
  };

  const { h, s } = hexToHSL(baseHex);

  const lightnessScale = {
    50: 97, 100: 94, 200: 86, 300: 74, 400: 60,
    500: 48, 600: 40, 700: 32, 800: 24, 900: 18, 950: 10,
  };

  const saturationAdjust = (lightness: number) => {
    if (lightness > 90) return Math.max(s * 0.3, 10);
    if (lightness > 80) return Math.max(s * 0.5, 15);
    if (lightness < 20) return Math.max(s * 0.7, 20);
    if (lightness < 15) return Math.max(s * 0.6, 15);
    return s;
  };

  const scale: Record<string, string> = {};
  for (const [key, lightness] of Object.entries(lightnessScale)) {
    scale[key] = hslToHex(h, saturationAdjust(lightness), lightness);
  }

  return scale;
}

// Generate color scales for links and buttons
const linkScale = generateColorScale(brandColors.link);
const linkHoverScale = generateColorScale(brandColors.linkHover);
const buttonScale = generateColorScale(brandColors.button);

export default {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    fontFamily: {
      sans: [
        'ui-monospace',
        'SFMono-Regular',
        'SF Mono',
        'Menlo',
        'Consolas',
        'Liberation Mono',
        'monospace',
      ],
      mono: [
        'ui-monospace',
        'SFMono-Regular',
        'SF Mono',
        'Menlo',
        'Consolas',
        'Liberation Mono',
        'monospace',
      ],
    },
    extend: {
      colors: {
        // Link colors (dark teal)
        link: linkScale,
        // Link hover colors (deep ruby)
        'link-hover': linkHoverScale,
        // Button colors (forest green)
        button: buttonScale,
        // Keep primary as alias for button for compatibility
        primary: buttonScale,
        // Accent uses link-hover (ruby)
        accent: linkHoverScale,
        theme: {
          bg: {
            DEFAULT: brandColors.dark.background,
            alt: brandColors.dark.backgroundAlt,
            surface: brandColors.dark.surface,
            dark: brandColors.dark.background,
            'dark-alt': brandColors.dark.backgroundAlt,
            'dark-surface': brandColors.dark.surface,
          },
          text: {
            DEFAULT: brandColors.dark.text,
            muted: brandColors.dark.textMuted,
            subtle: brandColors.dark.textSubtle,
            dark: brandColors.dark.text,
            'dark-muted': brandColors.dark.textMuted,
            'dark-subtle': brandColors.dark.textSubtle,
          },
          border: {
            DEFAULT: brandColors.dark.border,
            hover: brandColors.dark.borderHover,
            dark: brandColors.dark.border,
            'dark-hover': brandColors.dark.borderHover,
          },
          code: {
            bg: brandColors.code.background,
            text: brandColors.code.text,
            comment: brandColors.code.comment,
            keyword: brandColors.code.keyword,
            string: brandColors.code.string,
            function: brandColors.code.function,
            variable: brandColors.code.variable,
          },
          // Direct access to specific colors
          link: brandColors.link,
          linkHover: brandColors.linkHover,
          button: brandColors.button,
          buttonHover: brandColors.buttonHover,
        },
      },
      backgroundColor: {
        page: brandColors.dark.background,
        'page-dark': brandColors.dark.background,
      },
      textColor: {
        body: brandColors.dark.text,
        'body-dark': brandColors.dark.text,
      },
      borderColor: {
        subtle: brandColors.dark.border,
        'subtle-dark': brandColors.dark.border,
      },
    },
  },
  plugins: [],
} satisfies Config;
