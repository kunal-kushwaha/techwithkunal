"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface RevealProps extends React.HTMLAttributes<HTMLDivElement> {
	/** Delay in ms before the element animates in, for staggering. */
	delay?: number;
}

const Reveal = ({
	className,
	children,
	delay = 0,
	style,
	...props
}: RevealProps) => {
	const ref = useRef<HTMLDivElement>(null);
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setVisible(true);
					observer.disconnect();
				}
			},
			{ threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
		);
		observer.observe(el);
		return () => observer.disconnect();
	}, []);

	return (
		<div
			ref={ref}
			data-visible={visible}
			className={cn("reveal", className)}
			style={
				{ "--reveal-delay": `${delay}ms`, ...style } as CSSProperties
			}
			{...props}
		>
			{children}
		</div>
	);
};

export { Reveal };
