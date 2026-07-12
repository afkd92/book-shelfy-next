import { createTheme } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    accent: Palette["primary"];
    over: Palette["primary"];
  }
  interface PaletteOptions {
    accent?: PaletteOptions["primary"];
    over?: PaletteOptions["primary"];
  }
}

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#8cc3da",
      contrastText: "#353d2f",
    },
    secondary: {
      main: "#353d2f",
    },
    accent: {
      main: "#8cc3da",
    },
    over: {
      main: "#a7a7a7",
    },
    text: {
      primary: "#353d2f",
    },
  },
});

export default theme;
