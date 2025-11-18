import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#3f51b5",
    },
    background: {
      default: "#f4f6fc",
    },
  },
  typography: {

    fontFamily: "Poppins, sans-serif",
  },
});

export default theme;
