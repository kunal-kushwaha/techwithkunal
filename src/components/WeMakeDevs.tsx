import { WEMAKEDEVS_URL } from "@/constants";
import { cn } from "@/lib/utils";
import type { GeneralComponent } from "@/types";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "./ui/button";
import { CountUp } from "./ui/count-up";
import { Reveal } from "./ui/reveal";
import { SectionLabel } from "./ui/section-label";
import { ViewContainer } from "./ui/view-container";

const communityStats = [
	{ value: "200,000+", label: "builders" },
	{ value: "40", label: "countries" },
	{ value: "11", label: "cities" },
];

const WeMakeDevs = ({ className, ...props }: GeneralComponent) => {
	return (
		<section
			id="wemakedevs"
			className={cn(className, "py-14 md:py-20 lg:py-24")}
			{...props}
		>
			<ViewContainer>
				<Reveal className="relative isolate overflow-hidden rounded bg-gray-900 px-6 py-9 text-white md:px-12 md:py-14 lg:px-14">
					<div
						aria-hidden
						className="pattern-grid absolute inset-0 -z-10 text-white/[0.07] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]"
					/>
					<div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:gap-20">
						<div className="flex-1">
							<SectionLabel index="04" className="text-gray-400">
								Community
							</SectionLabel>
							<h2 className="font-display text-[40px] md:text-[52px] leading-[1.05] font-normal tracking-[-0.01em] mt-5 md:mt-7">
								WeMakeDevs
							</h2>
							<p className="text-gray-300 text-lg leading-relaxed mt-4 md:mt-5">
								The community I founded, now 200,000+ builders
								across 40 countries, with hackathons and meetups
								running on the ground in 11 cities. We help
								great developer tools reach the builders who
								will shape the future.
							</p>
							<div className="flex flex-col sm:flex-row gap-3 mt-8">
								<Link
									href={WEMAKEDEVS_URL}
									target="_blank"
									rel="noreferrer noopener"
									className={cn(
										buttonVariants({
											variant: "default",
											size: "lg",
										}),
										"group bg-primary-500 text-gray-900 hover:bg-white",
									)}
								>
									Visit WeMakeDevs{" "}
									<ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
								</Link>
								<Link
									href="https://discord.gg/wemakedevs"
									target="_blank"
									rel="noreferrer noopener"
									className={cn(
										buttonVariants({
											variant: "outline",
											size: "lg",
										}),
										"border-white/30 text-white hover:border-white/70 hover:bg-white/10",
									)}
								>
									Join the Discord
								</Link>
							</div>
						</div>
						<dl className="grid grid-cols-3 lg:w-[380px] lg:shrink-0 lg:grid-cols-1">
							{communityStats.map((stat, index) => (
								<div
									key={stat.label}
									className={cn(
										"flex flex-col border-white/20 py-4 lg:flex-row lg:items-baseline lg:justify-between lg:border-t lg:py-5",
										"border-t",
										index > 0 && "pl-4 lg:pl-0",
									)}
								>
									<dt className="order-last mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-gray-400 lg:mt-0 lg:text-xs">
										{stat.label}
									</dt>
									<dd className="text-2xl font-medium tracking-[-0.03em] tabular-nums md:text-4xl lg:text-[40px] lg:leading-none">
										<CountUp value={stat.value} />
									</dd>
								</div>
							))}
						</dl>
					</div>
				</Reveal>
			</ViewContainer>
		</section>
	);
};

export default WeMakeDevs;
