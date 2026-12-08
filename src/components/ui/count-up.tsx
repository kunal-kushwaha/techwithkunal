"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface CountUpProps {
	/** A value that starts with a number, e.g. "2M+", "200,000+" or "40". */
	value: string;
	className?: string;
}

const DURATION = 1600;

const CountUp = ({ value, className }: CountUpProps) => {
	const ref = useRef<HTMLSpanElement>(null);
	const [display, setDisplay] = useState(value);

	useEffect(() => {
		const el = ref.current;
		const match = value.match(/^([\d,]+)(.*)$/);
		if (!el || !match) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
			return;

		const target = Number(match[1].replace(/,/g, ""));
		const suffix = match[2];
		let frame = 0;

		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				observer.disconnect();
				const start = performance.now();
				const tick = (now: number) => {
					const t = Math.min((now - start) / DURATION, 1);
					const eased = 1 - (1 - t) ** 4;
					setDisplay(
						`${Math.round(target * eased).toLocaleString("en-US")}${suffix}`,
					);
					if (t < 1) frame = requestAnimationFrame(tick);
				};
				frame = requestAnimationFrame(tick);
			},
			{ threshold: 0.1 },
		);
		observer.observe(el);

		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
		};
	}, [value]);

	return (
		<span ref={ref} className={cn("tabular-nums", className)}>
			{display}
		</span>
	);
};

export { CountUp };
