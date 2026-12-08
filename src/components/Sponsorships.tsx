import {
	ArrowUpRight,
	HeartHandshake,
	LineChart,
	Rss,
	Zap,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { SponsorshipsProps } from "@/types";
import { buttonVariants } from "./ui/button";
import { Reveal } from "./ui/reveal";
import { SectionLabel } from "./ui/section-label";
import { ViewContainer } from "./ui/view-container";

const offerings = [
	{
		icon: Rss,
		title: "Dynamic content creation",
		description:
			"Leveraging my 700,000+ YouTube subscribers, I create engaging video content and write insightful blog posts, including newsletters. These platforms are perfect for educating the community about your projects and initiatives.",
	},
	{
		icon: Zap,
		title: "Engaging events",
		description:
			"I host a variety of events, both online and in-person, attended by thousands. This includes webinars, podcasts, and more, offering sponsors significant visibility and interaction opportunities with an enthusiastic audience.",
	},
	{
		icon: LineChart,
		title: "Strategic consulting",
		description:
			"With my experience in growing numerous open-source projects, I provide consultancy services to attract quality contributors and users, enhancing the visibility and impact of your projects.",
	},
	{
		icon: HeartHandshake,
		title: "DevRel support",
		description:
			"I extend support to your Developer Relations efforts, aligning with your team to maximize outreach and engagement, leveraging my expertise to boost your community presence and impact.",
	},
];

const Sponsorships = ({ className, ...props }: SponsorshipsProps) => {
	return (
		<section
			id="sponsorships"
			className={cn(className, "py-14 md:py-20 lg:py-24")}
			{...props}
		>
			<ViewContainer className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
				<Reveal className="lg:sticky lg:top-28 lg:self-start">
					<SectionLabel index="02" className="text-gray-600">
						Sponsorships
					</SectionLabel>
					<h2 className="font-display text-[40px] md:text-[52px] leading-[1.05] font-normal tracking-[-0.01em] mt-5 md:mt-7">
						Sponsorship opportunities
					</h2>
					<p className="text-gray-600 text-lg leading-relaxed mt-4 md:mt-5">
						As a passionate advocate for ethical community education
						and fostering meaningful connections, I offer unique
						sponsorship opportunities that benefit both your company
						and the broader developer community.
					</p>
					<Link
						href="https://forms.gle/9CFQwxwZPu3wKVLDA"
						target="_blank"
						rel="noreferrer noopener"
						className={cn(
							buttonVariants({ variant: "default", size: "lg" }),
							"group mt-8",
						)}
					>
						Get in touch
						<ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
					</Link>
				</Reveal>
				<Reveal
					delay={100}
					className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-px overflow-hidden rounded border border-gray-900/15 bg-gray-900/15"
				>
					{offerings.map((offering, index) => (
						<div
							key={offering.title}
							className="group relative bg-background p-6 md:p-8 transition-colors duration-300 hover:bg-gray-50"
						>
							<span
								aria-hidden
								className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-primary-500 transition-transform duration-500 ease-out group-hover:scale-x-100"
							/>
							<div className="flex items-center justify-between">
								<span className="font-mono text-xs tracking-[0.14em] text-primary-700">
									{String(index + 1).padStart(2, "0")}
								</span>
								<offering.icon
									className="h-6 w-6 text-gray-400 transition-colors duration-300 group-hover:text-gray-900"
									strokeWidth={1.5}
								/>
							</div>
							<h3 className="font-display text-[26px] md:text-[30px] leading-tight font-normal mt-10 md:mt-14">
								{offering.title}
							</h3>
							<p className="text-gray-600 text-base leading-relaxed mt-3">
								{offering.description}
							</p>
						</div>
					))}
				</Reveal>
			</ViewContainer>
		</section>
	);
};

export default Sponsorships;
