export default interface Theme {
  name: string;
  colors: {
    primary: string;
    primaryLight: string;
    primaryDark: string;
    secondary: string;
    accent: string;
    white: string;
    black: string;
    text: {
      primary: string;
      secondary: string;
      light: string;
      inverse: string;
    };
    background: {
      body: string;
      section: string;
      card: string;
      footer: string;
      overlay: string;
    };
    border: {
      light: string;
      normal: string;
      dark: string;
    };
    state: {
      success: string;
      warning: string;
      error: string;
      info: string;
    };
  };
  typography: {
    family: {
      heading: string;
      body: string;
    };
    weight: {
      light: number;
      regular: number;
      medium: number;
      semiBold: number;
      bold: number;
    };
    size: {
      hero: string;
      h1: string;
      h2: string;
      h3: string;
      h4: string;
      h5: string;
      h6: string;
      bodyLarge: string;
      body: string;
      bodySmall: string;
      caption: string;
    };
    lineHeight: {
      heading: number;
      body: number;
    };
  };
  spacing: {
    xxs: string;
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    xxl: string;
    xxxl: string;
    section: string;
    container: string;
  };
  radius: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    round: string;
    circle: string;
  };
  shadows: {
    xs: string;
    sm: string;
    md: string;
    lg: string;
  };
  borders: {
    thin: string;
    normal: string;
  };
  transitions: {
    fast: string;
    normal: string;
    slow: string;
  };
}
