import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";
import tailwindcssAnimate from "tailwindcss-animate";

const { fontFamily } = defaultTheme;

const config = {
	darkMode: "class",
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: "2rem",
			screens: {
				"2xl": "1400px",
			},
		},
		extend: {
			colors: {
				border: "hsl(var(--gray-100) / <alpha-value>)",
				input: "hsl(var(--input) / <alpha-value>)",
				ring: "hsl(var(--gray-100) / <alpha-value>)",
				background: "hsl(var(--background) / <alpha-value>)",
				foreground: "hsl(var(--gray-900) / <alpha-value>)",
				primary: {
					DEFAULT: "hsl(var(--primary-600) / <alpha-value>)",
					foreground:
						"hsl(var(--primary-foreground) / <alpha-value>)",
					25: "hsl(var(--primary-25) / <alpha-value>)",
					50: "hsl(var(--primary-50) / <alpha-value>)",
					100: "hsl(var(--primary-100) / <alpha-value>)",
					200: "hsl(var(--primary-200) / <alpha-value>)",
					300: "hsl(var(--primary-300) / <alpha-value>)",
					400: "hsl(var(--primary-400) / <alpha-value>)",
					500: "hsl(var(--primary-500) / <alpha-value>)",
					600: "hsl(var(--primary-600) / <alpha-value>)",
					700: "hsl(var(--primary-700) / <alpha-value>)",
					800: "hsl(var(--primary-800) / <alpha-value>)",
					900: "hsl(var(--primary-900) / <alpha-value>)",
				},
				gray: {
					25: "hsl(var(--gray-25) / <alpha-value>)",
					50: "hsl(var(--gray-50) / <alpha-value>)",
					100: "hsl(var(--gray-100) / <alpha-value>)",
					200: "hsl(var(--gray-200) / <alpha-value>)",
					300: "hsl(var(--gray-300) / <alpha-value>)",
					400: "hsl(var(--gray-400) / <alpha-value>)",
					500: "hsl(var(--gray-500) / <alpha-value>)",
					600: "hsl(var(--gray-600) / <alpha-value>)",
					700: "hsl(var(--gray-700) / <alpha-value>)",
					800: "hsl(var(--gray-800) / <alpha-value>)",
					900: "hsl(var(--gray-900) / <alpha-value>)",
				},
				secondary: {
					DEFAULT: "hsl(var(--secondary) / <alpha-value>)",
					foreground:
						"hsl(var(--secondary-foreground) / <alpha-value>)",
				},
				destructive: {
					DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
					foreground:
						"hsl(var(--destructive-foreground) / <alpha-value>)",
				},
				muted: {
					DEFAULT: "hsl(var(--muted) / <alpha-value>)",
					foreground: "hsl(var(--muted-foreground) / <alpha-value>)",
				},
				accent: {
					DEFAULT: "hsl(var(--accent) / <alpha-value>)",
					foreground: "hsl(var(--accent-foreground) / <alpha-value>)",
				},
				popover: {
					DEFAULT: "hsl(var(--popover) / <alpha-value>)",
					foreground:
						"hsl(var(--popover-foreground) / <alpha-value>)",
				},
				card: {
					DEFAULT: "hsl(var(--card) / <alpha-value>)",
					foreground: "hsl(var(--card-foreground) / <alpha-value>)",
				},
			},
			borderRadius: {
				lg: "var(--radius)",
				md: "calc(var(--radius) - 2px)",
				sm: "calc(var(--radius) - 4px)",
			},
			keyframes: {
				"accordion-down": {
					from: { height: "0" },
					to: { height: "var(--radix-accordion-content-height)" },
				},
				"accordion-up": {
					from: { height: "var(--radix-accordion-content-height)" },
					to: { height: "0" },
				},
				"fade-up": {
					from: {
						opacity: "0",
						transform: "translate3d(0, 16px, 0)",
					},
					to: { opacity: "1", transform: "none" },
				},
				marquee: {
					to: { transform: "translateX(-50%)" },
				},
			},
			animation: {
				"accordion-down": "accordion-down 0.2s ease-out",
				"accordion-up": "accordion-up 0.2s ease-out",
				"fade-up": "fade-up 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) both",
				marquee: "marquee 45s linear infinite",
			},
			fontFamily: {
				sans: ["var(--font-sans)", ...fontFamily.sans],
				display: ["var(--font-display)", ...fontFamily.serif],
				mono: ["var(--font-mono)", ...fontFamily.mono],
			},
		},
	},
	plugins: [tailwindcssAnimate],
} satisfies Config;

export default config;
