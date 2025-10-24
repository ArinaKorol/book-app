import "@emotion/react";

declare module "@emotion/react" {
  export interface Theme {
    colors: {
      primary: string;
      primaryHover: string;
      secondary: string;
      background: string;
      surface: string;
      text: string;
      error: string;
      success: string;
    };
    radii: {
      sm: string;
      md: string;
      lg: string;
    };
    
  }
}