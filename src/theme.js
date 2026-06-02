import { extendTheme } from "@chakra-ui/react";

const theme = extendTheme({
  config: {
    initialColorMode: "dark",
    useSystemColorMode: false,
  },
  styles: {
    global: {
      body: {
        bg: "#080808",
        color: "white",
        fontFamily: "'DM Sans', sans-serif",
      },
      "@import": [
        "url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&family=DM+Mono:wght@400;500&family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;1,9..144,300;1,9..144,400&display=swap')",
      ],
    },
  },
  colors: {
    cream: "#F5F0E8",
    acid: "#C8FF00",
    steel: "#8A9BAD",
    dim: "#2A2A2A",
    mid: "#1A1A1A",
  },
  fonts: {
    heading: "'Fraunces', serif",
    body: "'DM Sans', sans-serif",
    mono: "'DM Mono', monospace",
  },
});

export default theme;