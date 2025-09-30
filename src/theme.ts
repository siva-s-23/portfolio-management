import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: {
      main: "#1B5E20", // Dark green for logo and avatar
      light: "#4CAF50", // Light green for links and accents
    },
    secondary: {
      main: "#4CAF50", // Green for links
    },
    background: {
      default: "#FFFFFF",
      paper: "#F5F5F5", // Light gray for sidebar and cards
    },
    text: {
      primary: "#333333", // Dark gray for main text
      secondary: "#616161", // Light gray for secondary text
    },
    grey: {
      100: "#F5F5F5",
      200: "#EEEEEE",
      300: "#E0E0E0",
      400: "#BDBDBD",
      500: "#9E9E9E",
      600: "#757575",
      700: "#616161",
      800: "#424242",
      900: "#333333",
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: "2.5rem",
      fontWeight: 700,
      color: "#333333",
      lineHeight: 1.2,
    },
    h2: {
      fontSize: "1.5rem",
      fontWeight: 700,
      color: "#333333",
      lineHeight: 1.3,
    },
    h3: {
      fontSize: "1.25rem",
      fontWeight: 700,
      color: "#333333",
      lineHeight: 1.3,
    },
    body1: {
      fontSize: "1rem",
      color: "#333333",
      lineHeight: 1.5,
    },
    body2: {
      fontSize: "0.875rem",
      color: "#616161",
      lineHeight: 1.4,
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          boxShadow: "none",
          border: "1px solid #E0E0E0",
        },
      },
    },
    MuiTable: {
      styleOverrides: {
        root: {
          "& .MuiTableCell-root": {
            borderBottom: "1px solid #E0E0E0",
          },
        },
      },
    },
  },
});
