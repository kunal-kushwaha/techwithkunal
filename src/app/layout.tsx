import type { Metadata } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { Toaster } from "sonner";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
// import { ThemeProvider } from '@/components/theme-provider';
import { cn } from "@/lib/utils";

const fontSans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const fontDisplay = Instrument_Serif({
	subsets: ["latin"],
	weight: "400",
	style: ["normal", "italic"],
	variable: "--font-display",
});
const fontMono = JetBrains_Mono({
	subsets: ["latin"],
	variable: "--font-mono",
});

export const metadata: Metadata = {
	title: "Kunal Kushwaha",
	description:
		"Kunal Kushwaha is the founder of WeMakeDevs, a CNCF Ambassador and a GitHub Star who has taught millions of developers on YouTube.",
	metadataBase: new URL("https://techwithkunal.com"),
	openGraph: {
		title: "Kunal Kushwaha",
		description:
			"Kunal Kushwaha is the founder of WeMakeDevs, a CNCF Ambassador and a GitHub Star who has taught millions of developers on YouTube.",
		url: "https://techwithkunal.com",
		siteName: "Kunal Kushwaha",
		images: {
			url: "/opengraph-image.png",
			width: 1920,
			height: 960,
			alt: "Driving Innovation, Educating Minds, and Strengthening Developer Relations",
		},
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className="scroll-smooth scroll-py-20">
			<body
				className={cn(
					"font-sans antialiased",
					fontSans.variable,
					fontDisplay.variable,
					fontMono.variable,
				)}
			>
				{
					//<ThemeProvider               Keep it here for future use
					// attribute="class"
					// defaultTheme="light"
					// enableSystem
					// disableTransitionOnChange
					//>
				}
				<noscript>
					<style>{".reveal{opacity:1;transform:none}"}</style>
				</noscript>
				<Navbar />
				{children}
				<Footer />
				{
					//</ThemeProvider>
				}
				<Toaster richColors />
				<Analytics />
			</body>
		</html>
	);
}
