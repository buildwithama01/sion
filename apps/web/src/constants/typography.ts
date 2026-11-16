export const fontFamilies = {
  regular: "var(--font-google-sans)",
  medium: "var(--font-google-sans)",
  semiBold: "var(--font-google-sans)",
  bold: "var(--font-google-sans)",
  urbanist: "var(--font-urbanist)",
} as const;

export const typography = {
  display: {
    fontFamily: fontFamilies.bold,
    fontSize: "38px",
    lineHeight: "46px",
    letterSpacing: "0.05em",
  },
  h1: {
    fontFamily: fontFamilies.bold,
    fontSize: "30px",
    lineHeight: "38px",
    letterSpacing: "0.02em",
  },
  h2: {
    fontFamily: fontFamilies.bold,
    fontSize: "24px",
    lineHeight: "32px",
    letterSpacing: "0.01em",
  },
  h3: {
    fontFamily: fontFamilies.semiBold,
    fontSize: "20px",
    lineHeight: "28px",
  },
  bodyLarge: {
    fontFamily: fontFamilies.regular,
    fontSize: "16px",
    lineHeight: "24px",
  },
  body: {
    fontFamily: fontFamilies.regular,
    fontSize: "14px",
    lineHeight: "20px",
  },
  caption: {
    fontFamily: fontFamilies.medium,
    fontSize: "12px",
    lineHeight: "16px",
    letterSpacing: "0.02em",
  },
  tagline: {
    fontFamily: fontFamilies.medium,
    fontSize: "15px",
    lineHeight: "22px",
    letterSpacing: "0.05em",
  },
} as const;

