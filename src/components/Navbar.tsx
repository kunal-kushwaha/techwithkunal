"use client";
import { useEffect, useState } from "react";

import { logoType } from "@/assets";
import { NAV_LINKS } from "@/constants";
import { cn } from "@/lib/utils";
import type { NavbarProps } from "@/types";
import { Cross2Icon, HamburgerMenuIcon } from "@radix-ui/react-icons";
import Image from "next/image";
import Link from "next/link";
import { Button, buttonVariants } from "./ui/button";
import { ViewContainer } from "./ui/view-container";

const Navbar = ({ className, ...props }: NavbarProps) => {
	const [isOpen, setIsOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const [active, setActive] = useState("");

	// Show the hairline under the bar once the page scrolls.
	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 16);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	// Underline the link of the section currently in view.
	useEffect(() => {
		const sections = NAV_LINKS.links
			.filter(link => link.url.startsWith("#"))
			.map(link => document.getElementById(link.url.slice(1)))
			.filter((el): el is HTMLElement => el !== null);
		const observer = new IntersectionObserver(
			entries => {
				for (const entry of entries) {
					const id = `#${entry.target.id}`;
					if (!entry.isIntersecting) {
						setActive(prev => (prev === id ? "" : prev));
					}
				}
				for (const entry of entries) {
					if (entry.isIntersecting) setActive(`#${entry.target.id}`);
				}
			},
			{ rootMargin: "-45% 0px -50% 0px" },
		);
		for (const section of sections) observer.observe(section);
		return () => observer.disconnect();
	}, []);

	return (
		<nav
			className={cn(
				className,
				"sticky top-0 z-50 border-b bg-background/90 backdrop-blur-md transition-colors duration-300",
				scrolled || isOpen
					? "border-gray-900/15"
					: "border-transparent",
			)}
			{...props}
		>
			<ViewContainer className="flex h-16 items-center justify-between">
				<Link href="/" onClick={() => setIsOpen(false)}>
					<Image
						src={logoType}
						alt="Kunal Kushwaha"
						className="w-36 shrink-0 md:w-40"
						priority
					/>
				</Link>
				<ul className="hidden lg:flex items-center gap-7">
					{NAV_LINKS.links.map(link => (
						<li key={link.url}>
							<Link
								href={link.url}
								className={cn(
									"relative py-1 text-[15px] font-medium transition-colors duration-200",
									"after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:bg-primary-500 after:transition-transform after:duration-300",
									active === link.url
										? "text-gray-900 after:scale-x-100"
										: "text-gray-600 hover:text-gray-900 after:scale-x-0 hover:after:scale-x-100",
								)}
								target={
									link.openInNewPage ? "_blank" : undefined
								}
								rel={
									link.openInNewPage
										? "noreferrer noopener"
										: undefined
								}
							>
								{link.name}
							</Link>
						</li>
					))}
					{NAV_LINKS.cta && (
						<li>
							<Link
								href={NAV_LINKS.cta.url}
								className={cn(buttonVariants())}
								target={
									NAV_LINKS.cta.openInNewPage
										? "_blank"
										: undefined
								}
								rel={
									NAV_LINKS.cta.openInNewPage
										? "noreferrer noopener"
										: undefined
								}
							>
								{NAV_LINKS.cta.name}
							</Link>
						</li>
					)}
				</ul>
				<Button
					variant="outline"
					size="icon"
					onClick={() => setIsOpen(prev => !prev)}
					className="lg:hidden"
					aria-label="Toggle menu button"
					aria-expanded={isOpen}
				>
					{isOpen ? <Cross2Icon /> : <HamburgerMenuIcon />}
				</Button>
			</ViewContainer>

			{/* Mobile menu */}
			<div
				className={cn(
					"lg:hidden absolute inset-x-0 top-full border-b border-gray-900/15 bg-background transition-all duration-300 ease-out",
					isOpen
						? "visible translate-y-0 opacity-100"
						: "invisible -translate-y-2 opacity-0",
				)}
			>
				<ViewContainer className="pb-5">
					<ul>
						{NAV_LINKS.links.map((link, index) => (
							<li
								key={link.url}
								className={cn(
									"border-b border-gray-900/10 transition-all duration-300 ease-out",
									isOpen
										? "translate-x-0 opacity-100"
										: "-translate-x-2 opacity-0",
								)}
								style={{
									transitionDelay: isOpen
										? `${40 + index * 35}ms`
										: "0ms",
								}}
							>
								<Link
									href={link.url}
									className="flex items-baseline gap-4 py-4 font-display text-[26px] font-normal"
									onClick={() => setIsOpen(false)}
									target={
										link.openInNewPage
											? "_blank"
											: undefined
									}
									rel={
										link.openInNewPage
											? "noreferrer noopener"
											: undefined
									}
								>
									<span
										className={cn(
											"font-mono text-xs font-normal",
											active === link.url
												? "text-primary-600"
												: "text-gray-400",
										)}
									>
										{String(index + 1).padStart(2, "0")}
									</span>
									{link.name}
								</Link>
							</li>
						))}
					</ul>
					{NAV_LINKS.cta && (
						<Link
							href={NAV_LINKS.cta.url}
							className={cn(
								buttonVariants({ size: "lg" }),
								"mt-5 w-full",
							)}
							onClick={() => setIsOpen(false)}
							target={
								NAV_LINKS.cta.openInNewPage
									? "_blank"
									: undefined
							}
							rel={
								NAV_LINKS.cta.openInNewPage
									? "noreferrer noopener"
									: undefined
							}
						>
							{NAV_LINKS.cta.name}
						</Link>
					)}
				</ViewContainer>
			</div>
		</nav>
	);
};

export default Navbar;
