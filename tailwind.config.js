/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        northup: {
          bg: "#0B0908",
          void: "#080302",
          secondary: "#15100E",
          brown: "#26130E",
          orange: "#FF4D0A",
          amber: "#FF8738",
          crimson: "#D41600",
          ember: "#760900",
          emberDark: "#380702",
          white: "#F5F1ED",
          muted: "#BDB4AE",
          ivory: "#F5F1EB",
          ivoryTop: "#FAF8F5",
          ivoryBorder: "#E7E2D8",
          ink: "#0F0E0C",
          inkSecondary: "#544E48",
          border: "rgba(255, 255, 255, 0.12)",
          card: "#15100E",
          surface: "#1E1613",
          pill: "#241A16",
        },
        arulis: {
          forest: "#0F3D2E",
          sage: "#6B8F71",
          ivory: "#FDFBF7",
          cream: "#F6F3EC",
          stone: "#ECE7DE",
          gold: "#D4AF37",
          goldMuted: "#B89730",
          charcoal: "#1A1D1A",
          dark: "#0A241B",
          darker: "#061711",
        }
      },
      fontFamily: {
        display: ["'Jaro'", "sans-serif"],
        callout: ["'Anton'", "sans-serif"],
        keania: ["'Keania One'", "cursive"],
        mono: ["'IBM Plex Mono'", "monospace"],
        jaro: ["'Jaro'", "sans-serif"],
        anton: ["'Anton'", "sans-serif"],
        hammer: ["'Hammersmith One'", "sans-serif"],
        inter: ["'Inter'", "sans-serif"],
        playfair: ["'Playfair Display'", "serif"],
        montserrat: ["'Montserrat'", "sans-serif"],
        syne: ["'Syne'", "sans-serif"],
        oswald: ["'Oswald'", "sans-serif"],
        jetbrains: ["'JetBrains Mono'", "monospace"],
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        ambientPulse: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.7' },
        }
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        'marquee-fast': 'marquee 18s linear infinite',
        ambientPulse: 'ambientPulse 6s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
