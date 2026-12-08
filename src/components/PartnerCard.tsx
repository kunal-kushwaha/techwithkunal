import Image from "next/image";
import { cn } from "@/lib/utils";
import type { PartnerData } from "@/types";

interface PartnerCardProps extends React.HTMLAttributes<HTMLElement> {
	partner: PartnerData;
}

const PartnerCard = ({ className, partner, ...props }: PartnerCardProps) => {
	return (
		<figure
			className={cn(
				"flex flex-col rounded border border-gray-900/10 bg-white p-6 md:p-7 transition-colors duration-300 hover:border-gray-900/40",
				className,
			)}
			{...props}
		>
			<Image
				src={partner.logo}
				alt={partner.name}
				className="h-8 w-auto max-w-[150px] self-start object-contain object-left"
			/>
			<blockquote className="mt-6 text-base md:text-[17px] leading-relaxed text-gray-800">
				{partner.quote}
			</blockquote>
			<figcaption className="mt-6 flex items-center gap-3 border-t border-gray-900/10 pt-5">
				<Image
					src={partner.image}
					alt={partner.author}
					className="h-10 w-10 rounded-full object-cover"
				/>
				<div className="leading-tight">
					<p className="font-medium text-gray-900">
						{partner.author}
					</p>
					<p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-gray-500">
						{partner.role ?? partner.name}
					</p>
				</div>
			</figcaption>
		</figure>
	);
};

export { PartnerCard };
