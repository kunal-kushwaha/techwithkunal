import { cn } from "@/lib/utils";

interface SectionLabelProps extends React.HTMLAttributes<HTMLParagraphElement> {
	index: string;
}

/** Small numbered monospace label that sits above a section heading. */
const SectionLabel = ({
	index,
	className,
	children,
	...props
}: SectionLabelProps) => {
	return (
		<p
			className={cn(
				"flex items-center gap-3 font-mono text-xs uppercase tracking-[0.14em]",
				className,
			)}
			{...props}
		>
			<span className="h-px w-8 shrink-0 bg-primary-500" aria-hidden />
			<span>
				{index} — {children}
			</span>
		</p>
	);
};

export { SectionLabel };
