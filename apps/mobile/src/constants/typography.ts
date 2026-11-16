export const fontFamilies = {
  regular: "GoogleSans-Regular",
  medium: "GoogleSans-Medium",
  semiBold: "GoogleSans-SemiBold",
  bold: "GoogleSans-Bold",
  extraBold: "GoogleSans-Bold",
  black: "GoogleSans-Bold",
} as const;

export const urbanistFontFamily = "Urbanist" as const;

export const fontAssets = {
  "GoogleSans-Regular": require("../assets/fonts/Google_Sans/static/GoogleSans-Regular.ttf"),
  "GoogleSans-Medium": require("../assets/fonts/Google_Sans/static/GoogleSans-Medium.ttf"),
  "GoogleSans-SemiBold": require("../assets/fonts/Google_Sans/static/GoogleSans-SemiBold.ttf"),
  "GoogleSans-Bold": require("../assets/fonts/Google_Sans/static/GoogleSans-Bold.ttf"),
  [urbanistFontFamily]: require("../assets/fonts/Urbanist/Urbanist-VariableFont_wght.ttf"),
};

export const typography = {
  display: {
    fontFamily: fontFamilies.black,
    fontSize: 38,
    lineHeight: 46,
    letterSpacing: 2,
  },
  h1: {
    fontFamily: fontFamilies.bold,
    fontSize: 30,
    lineHeight: 38,
    letterSpacing: 0.5,
  },
  h2: {
    fontFamily: fontFamilies.bold,
    fontSize: 24,
    lineHeight: 32,
    letterSpacing: 0.25,
  },
  h3: {
    fontFamily: fontFamilies.semiBold,
    fontSize: 20,
    lineHeight: 28,
  },
  bodyLarge: {
    fontFamily: fontFamilies.regular,
    fontSize: 16,
    lineHeight: 24,
  },
  body: {
    fontFamily: fontFamilies.regular,
    fontSize: 14,
    lineHeight: 20,
  },
  caption: {
    fontFamily: fontFamilies.medium,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.5,
  },
  tagline: {
    fontFamily: fontFamilies.medium,
    fontSize: 15,
    lineHeight: 22,
    letterSpacing: 1.2,
  },
} as const;
