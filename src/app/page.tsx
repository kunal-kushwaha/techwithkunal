import { header } from "@/assets";
import {
	Header,
	HeaderCta,
	HeaderDescription,
	HeaderImage,
	HeaderTitle,
} from "@/components/Header";
import Newsletter from "@/components/Newsletter";
import Partners from "@/components/Partners";
import Sponsorships from "@/components/Sponsorships";
import WeMakeDevs from "@/components/WeMakeDevs";
import YouTube from "@/components/YouTube";
import { buttonVariants } from "@/components/ui/button";
import { ViewContainer } from "@/components/ui/view-container";
import { STATS, WEMAKEDEVS_URL, YOUTUBE_URL } from "@/constants";
import { cn } from "@/lib/utils";
import Link from "next/link";

const linkClass = "underline hover:no-underline";

export default function Home() {
	return (
		<main>
			<Header>
				<HeaderTitle>
					Teaching millions how to code and helping businesses scale.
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
					, a CNCF Ambassador, a GitHub Star and a TEDx speaker who
					has taught millions of developers on{" "}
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
						href="#newsletter"
						className={cn(
							buttonVariants({ variant: "outline", size: "lg" }),
						)}
					>
						Join the newsletter
					</Link>
					<Link
						href={YOUTUBE_URL}
						target="_blank"
						rel="noreferrer noopener"
						className={cn(
							buttonVariants({ variant: "default", size: "lg" }),
						)}
					>
						Watch on YouTube
					</Link>
				</HeaderCta>
				<HeaderImage src={header} alt="Kunal Kushwaha" />
			</Header>
			<section aria-label="Highlights" className="pb-16 md:pb-20">
				<ViewContainer>
					<dl className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
						{STATS.map(stat => (
							<div
								key={stat.label}
								className="flex flex-col px-6 py-6 md:py-8 border-2 border-gray-100 bg-gray-50 rounded-xl"
							>
								<dt className="text-gray-500 text-sm md:text-base">
									{stat.label}
								</dt>
								<dd className="text-3xl md:text-4xl font-semibold mt-1 md:mt-2 order-first">
									{stat.value}
								</dd>
							</div>
						))}
					</dl>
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
