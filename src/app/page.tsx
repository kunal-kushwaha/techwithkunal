import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { header } from "@/assets";
import {
	Header,
	HeaderAccent,
	HeaderContent,
	HeaderCta,
	HeaderDescription,
	HeaderEyebrow,
	HeaderImage,
	HeaderTitle,
} from "@/components/Header";
import LogoMarquee from "@/components/LogoMarquee";
import Newsletter from "@/components/Newsletter";
import Partners from "@/components/Partners";
import Sponsorships from "@/components/Sponsorships";
import { buttonVariants } from "@/components/ui/button";
import { CountUp } from "@/components/ui/count-up";
import { Reveal } from "@/components/ui/reveal";
import { ViewContainer } from "@/components/ui/view-container";
import WeMakeDevs from "@/components/WeMakeDevs";
import YouTube from "@/components/YouTube";
import { COLLAB_URL, STATS, WEMAKEDEVS_URL, YOUTUBE_URL } from "@/constants";
import { cn } from "@/lib/utils";

const linkClass =
	"font-medium text-gray-900 underline decoration-primary-500 decoration-1 underline-offset-4 transition-colors hover:text-primary-700";

export default function Home() {
	return (
		<main>
			<Header>
				<HeaderContent>
					<HeaderEyebrow>
						CNCF Ambassador / GitHub Star / TEDx speaker
					</HeaderEyebrow>
					<HeaderTitle>
						Teaching <HeaderAccent>millions</HeaderAccent> how to
						code and helping businesses{" "}
						<HeaderAccent>scale</HeaderAccent>.
					</HeaderTitle>
					<HeaderDescription>
						Kunal Kushwaha is the founder of{" "}
						<Link
							href={WEMAKEDEVS_URL}
							className={linkClass}
							target="_blank"
							rel="noreferrer noopener"
						>
							WeMakeDevs
						</Link>
						, a CNCF Ambassador, a GitHub Star and a TEDx speaker
						who has taught millions of developers on{" "}
						<Link
							href={YOUTUBE_URL}
							className={linkClass}
							target="_blank"
							rel="noreferrer noopener"
						>
							YouTube
						</Link>{" "}
						and built a global community of over 2 million tech
						enthusiasts. He has served as a Global Field CTO, led
						Developer Relations teams at tech unicorns, and keynoted
						KubeCon + CloudNativeCon in Europe and India. Today he
						advises companies on their cloud-native and AI journeys,
						go-to-market strategy, and scaling developer ecosystems.
					</HeaderDescription>
					<HeaderCta>
						<Link
							href="#sponsorships"
							className={cn(
								buttonVariants({
									variant: "outline",
									size: "lg",
								}),
								"group",
							)}
						>
							Learn more
							<ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
						</Link>
						<Link
							href={COLLAB_URL}
							target="_blank"
							rel="noreferrer noopener"
							className={cn(
								buttonVariants({
									variant: "default",
									size: "lg",
								}),
								"group",
							)}
						>
							Work with me
							<ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
						</Link>
					</HeaderCta>
				</HeaderContent>
				<HeaderImage src={header} alt="Kunal Kushwaha">
					<span>Kunal Kushwaha</span>
					<span>Founder, WeMakeDevs</span>
				</HeaderImage>
			</Header>
			<section aria-label="Highlights" className="pb-14 md:pb-20">
				<ViewContainer>
					<Reveal>
						<dl className="grid grid-cols-2 md:grid-cols-4 border-y border-gray-900/20">
							{STATS.map((stat, index) => (
								<div
									key={stat.label}
									className={cn(
										"flex flex-col border-gray-900/15 py-6 md:py-9 md:px-8",
										index % 2 === 0
											? "pr-4"
											: "pl-5 border-l",
										index >= 2 && "border-t md:border-t-0",
										index === 0 ? "md:pl-0" : "md:border-l",
									)}
								>
									<dt className="font-mono text-[11px] md:text-xs uppercase tracking-[0.12em] text-gray-500">
										{stat.label}
									</dt>
									<dd className="order-first mb-2 md:mb-3 font-display text-[44px] md:text-[60px] leading-none font-normal tracking-[-0.01em]">
										<CountUp value={stat.value} />
									</dd>
								</div>
							))}
						</dl>
					</Reveal>
					<Reveal
						delay={120}
						className="mt-10 md:mt-14 flex flex-col gap-5 md:flex-row md:items-center md:gap-10"
					>
						<p className="shrink-0 font-mono text-xs uppercase tracking-[0.14em] text-gray-500 md:max-w-[170px]">
							Trusted by developer-first companies
						</p>
						<div className="min-w-0 flex-1">
							<LogoMarquee />
						</div>
					</Reveal>
				</ViewContainer>
			</section>
			<YouTube />
			<Sponsorships />
			<Partners />
			<WeMakeDevs />
			<Newsletter />
		</main>
	);
}
