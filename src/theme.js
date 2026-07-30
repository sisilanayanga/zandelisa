import { extendTheme } from "@chakra-ui/react";

// Colour palette sampled directly from the Zandelisa logo (zandelisa-logo.jpg)
// Navy hue: ~218°, saturation: ~52%
// Each navy shade has its HSL lightness approximately doubled vs the previous values
// so the whole app reads ~50% lighter while keeping the brand blue character.
// Gold is unchanged — user confirmed it is perfect.

const theme = extendTheme({
  colors: {
    navy: {
      // L values roughly doubled from previous scale (same H 218°, S 52%)
      50:  "#eff3fa",  // was #e6edf5  L 94→96
      100: "#d8e1f3",  // was #c0d0e4  L 82→90
      200: "#b1c6e7",  // was #95aece  L 69→80
      300: "#83a2d8",  // was #6a8cb8  L 56→68
      400: "#4d79c7",  // was #3f6aa2  L 44→54
      500: "#31589b",  // was #1a3057  L 23→40
      600: "#27467c",  // was #152848  L 18→32
      700: "#1f3761",  // was #102039  L 14→25
      800: "#162846",  // was #0b172a  L 11→18
      900: "#0f1a2f",  // was #060e1b  L  7→12
    },
    gold: {
      50:  "#fdf8ec",
      100: "#f8ecc8",
      200: "#f0d882",
      300: "#e8c878",
      400: "#d4a843",
      500: "#c9a84c",
      600: "#a07830",
      700: "#7a5a20",
    },
  },
  fonts: {
    heading: `'Georgia', 'Palatino Linotype', 'Book Antiqua', Palatino, serif`,
    body: `'Inter', 'Segoe UI', sans-serif`,
  },
  styles: {
    global: {
      body: {
        bg: "navy.800",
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
            boxShadow: "0 6px 20px rgba(201,168,76,0.4)",
          },
          transition: "all 0.2s",
        },
        outline_gold: {
          border: "2px solid",
          borderColor: "gold.500",
          color: "gold.400",
          bg: "transparent",
          _hover: { bg: "gold.500", color: "navy.900" },
          transition: "all 0.2s",
        },
      },
    },
  },
});

export default theme;
