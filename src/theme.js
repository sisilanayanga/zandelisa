import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  colors: {
    navy: {
      50: "#e8eaf6",
      100: "#c5cae9",
      500: "#1a237e",
      600: "#151b6e",
      700: "#0d1257",
      800: "#080c40",
      900: "#03062e",
    },
    gold: {
      100: "#fff8e1",
      300: "#ffe082",
      400: "#ffd54f",
      500: "#c9a84c",
      600: "#b8860b",
      700: "#9a6f00",
    },
  },
  fonts: {
    heading: `'Georgia', 'Times New Roman', serif`,
    body: `'Inter', 'Segoe UI', sans-serif`,
  },
  styles: {
    global: {
      body: {
        bg: "#0d1257",
        color: "white",
      },
    },
  },
  components: {
    Button: {
      variants: {
        gold: {
          bg: "gold.500",
          color: "navy.900",
          fontWeight: "bold",
          _hover: {
            bg: "gold.600",
            transform: "translateY(-2px)",
            boxShadow: "lg",
          },
          transition: "all 0.2s",
        },
        outline_gold: {
          border: "2px solid",
          borderColor: "gold.500",
          color: "gold.500",
          bg: "transparent",
          _hover: { bg: "gold.500", color: "navy.900" },
          transition: "all 0.2s",
        },
      },
    },
  },
});

export default theme;
