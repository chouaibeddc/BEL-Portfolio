// src/theme/theme.ts
import type Theme from "./theme.interface";

export const theme: Theme = {
  name: "BEL Portfolio",
  colors: {
    primary: "#138086",
    primaryLight: "rgb(26, 144, 142)",
    primaryDark: "#062628",

    secondary: "#062628",
    accent: "#4DB6AC",

    white: "#FFFFFF",
    black: "#000000",

    text: {
      primary: "#062628",
      secondary: "#6C6C6C",
      light: "#909090",
      inverse: "#FFFFFF",
    },
    background: {
      body: "#FFFFFF",
      section: "#F8FCFC",
      card: "#FFFFFF",
      footer: "#E7F2F3",
      overlay: "rgba(6,38,40,.65)",
    },
    border: {
      light: "#E7EFEF",
      normal: "#D6E6E6",
      dark: "#B7D1D1",
    },
    state: {
      success: "#2E7D32",
      warning: "#F4B400",
      error: "#D32F2F",
      info: "#0288D1",
    },
  },
  typography: {
    family: {
      heading: "'DM Serif Display', serif",
      body: "'Roboto', sans-serif",
    },
    weight: {
      light: 300,
      regular: 400,
      medium: 500,
      semiBold: 600,
      bold: 700,
    },
    size: {
      hero: "72px",
      h1: "60px",
      h2: "48px",
      h3: "38px",
      h4: "30px",
      h5: "24px",
      h6: "20px",
      bodyLarge: "18px",
      body: "16px",
      bodySmall: "14px",
      caption: "12px",
    },
    lineHeight: {
      heading: 1.2,
      body: 1.7,
    },
  },
  spacing: {
    xxs: "4px",
    xs: "8px",
    sm: "12px",
    md: "16px",
    lg: "24px",
    xl: "32px",
    xxl: "48px",
    xxxl: "72px",

    section: "120px",
    container: "1400px",
  },
  radius: {
    xs: "4px",
    sm: "8px",
    md: "12px",
    lg: "20px",
    xl: "32px",
    round: "9999px",
    circle: "50%",
  },
  shadows: {
    xs: "0 2px 6px rgba(0,0,0,.03)",
    sm: "0 8px 20px rgba(0,0,0,.05)",
    md: "0 15px 35px rgba(0,0,0,.08)",
    lg: "0 25px 60px rgba(0,0,0,.12)",
  },
  borders: {
    thin: "1px solid #E7EFEF",
    normal: "2px solid #1B4541",
  },
  transitions: {
    fast: ".15s ease",
    normal: ".25s ease",
    slow: ".45s ease",
  },
} as const;
