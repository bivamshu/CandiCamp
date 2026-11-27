
export interface PartyTheme {
    name: string;
    colors: {
      primary: string;
      primaryDark: string;
      secondary: string;
      background: string;
      surface: string;
      text: string;
      muted: string;
      border: string;
      accent: string;
    };
    typography: {
      heading: string;
      body: string;
    };
    radius: {
      card: string;
      button: string;
    };
  }
  