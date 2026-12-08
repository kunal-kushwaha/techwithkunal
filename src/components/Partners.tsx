import Link from "next/link";
import {
	bootdevAuthor,
	bootdevLogo,
	kodecloudAuthor,
	kodecloudLogo,
	komodorAuthor,
	komodorLogo,
	kubesphereAuthor,
	kubesphereAuthor2,
	kubesphereLogo,
	riseinAuthor,
	riseinLogo,
	slashdataAuthor,
	slashdataLogo,
	streamAuthor,
	streamLogo,
	teleportAuthor,
	teleportLogo,
	wilcoAuthor,
	wilcoLogo,
} from "@/assets/testimonials";
import { COLLAB_URL, CONTACT_EMAIL } from "@/constants";
import { cn } from "@/lib/utils";
import type { PartnerData } from "@/types";
import { PartnerCard } from "./PartnerCard";
import { buttonVariants } from "./ui/button";
import { Reveal } from "./ui/reveal";
import { SectionLabel } from "./ui/section-label";
import { ViewContainer } from "./ui/view-container";

const partnersData: PartnerData[] = [
	{
		image: bootdevAuthor,
		logo: bootdevLogo,
		author: "Lane",
		name: "Boot Dev",
		quote: "Fantastic, looking forward to more. I think you're doing great, I'd love to continue swinging by the channel whenever you feel it's appropriate. Boot.dev has a YouTube channel now, so I'd love to have you on there as well.",
	},
	{
		image: kodecloudAuthor,
		logo: kodecloudLogo,
		author: "Prabhjyot Kaur",
		name: "Kode Kloud",
		quote: "Excellent! So there was a sudden spike in audience from YT redirected to our site after the collaboration and that was really good to see.",
	},
	{
		image: teleportAuthor,
		logo: teleportLogo,
		author: "Kateryna Ivashchenko",
		name: "Teleport",
		quote: "Partnering with Kunal and his community was one of the highlights for the Teleport team this year. The quality of content is top-notch, the community engagement is very high, and the ROI is there to prove it. It brought in 10K+ new web sessions and 100+ downloads with majority being new users.",
	},
	{
		image: wilcoAuthor,
		logo: wilcoLogo,
		author: "Alexandra Macias",
		name: "Wilco",
		quote: "It was extremely successful. We got around 1700 signups through our campaigns. Thank you for everything, Kunal. You have a wonderful community.",
	},
	{
		image: kubesphereAuthor,
		logo: kubesphereLogo,
		author: "Yun Li",
		name: "Kubesphere",
		quote: "It's been a great feeling to collaborate with Kunal and his community, and he has made the entire process a pleasure. Kunal has made great contributions to letting more people know the benefits of our services and increase our user base. We got over 11K stars and 5K signups.",
	},
	{
		image: kubesphereAuthor2,
		logo: kubesphereLogo,
		author: "Calvin Yu",
		name: "Kubesphere",
		quote: "Very efficient, smooth communication and focused work. 15+ twitter followers and 30 + starts in two days!",
	},
	{
		image: komodorAuthor,
		logo: komodorLogo,
		author: "Udi Hofesh",
		name: "Komodor",
		quote: "AMAZING!!! After every activity with Kunal my community grows by 100s and the same goes for GH stars!",
	},
	{
		image: riseinAuthor,
		logo: riseinLogo,
		author: "Ankit Raj",
		name: "Rise in",
		quote: "He delivered more than he promised. I am absolutely happy and would keep working with him on a regular basis. It brought in 2000+ signups for our web3 bootcamp!",
	},
	{
		image: streamAuthor,
		logo: streamLogo,
		author: "Kimmy Leslie",
		name: "Stream",
		quote: "We've worked on various collaborations with Kunal's community, all of which have been an extraordinary and profitable experience. Kunal's interest to detail, clear expectations, and innovative work paired with his reach is a fantastic equation. The partnership brought in 100+ chat trials in Q4!",
	},
	{
		image: slashdataAuthor,
		logo: slashdataLogo,
		author: "Nurpari Damirova",
		name: "Slash Data",
		quote: "The collab was smooth and very fruitful! We got 283 qualified responses for our survey!",
	},
];

// Display order of the testimonials, arranged so the masonry columns balance.
const partnersOrder = [2, 1, 4, 8, 0, 7, 3, 5, 9, 6];

const Partners = () => {
	return (
		<section
			id="testimonials"
			className="relative isolate border-y border-gray-900/10 bg-gray-50 py-16 md:py-24"
		>
			<div
				aria-hidden
				className="pattern-dots absolute inset-x-0 top-0 -z-10 h-72 text-gray-900/[0.14] [mask-image:linear-gradient(to_bottom,black,transparent)]"
			/>
			<ViewContainer>
				<Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
					<div className="max-w-2xl">
						<SectionLabel index="03" className="text-gray-600">
							Testimonials
						</SectionLabel>
						<h2 className="font-display text-[40px] md:text-[52px] leading-[1.05] font-normal tracking-[-0.01em] mt-5 md:mt-7">
							What sponsors say
						</h2>
						<p className="text-gray-600 text-lg leading-relaxed mt-4">
							Developer-first companies that partnered with me and
							the community, in their own words.
						</p>
					</div>
					<div className="flex flex-col sm:flex-row gap-3 shrink-0">
						<Link
							href={COLLAB_URL}
							target="_blank"
							rel="noreferrer noopener"
							className={cn(
								buttonVariants({
									variant: "default",
									size: "lg",
								}),
							)}
						>
							Book a call
						</Link>
						<Link
							href={`mailto:${CONTACT_EMAIL}`}
							className={cn(
								buttonVariants({
									variant: "outline",
									size: "lg",
								}),
							)}
						>
							Email me
						</Link>
					</div>
				</Reveal>
				<div className="columns-1 md:columns-2 lg:columns-3 gap-6">
					{partnersOrder.map((partnerIndex, index) => (
						<Reveal
							key={partnersData[partnerIndex].author}
							delay={(index % 3) * 100}
							className="mb-6 break-inside-avoid"
						>
							<PartnerCard partner={partnersData[partnerIndex]} />
						</Reveal>
					))}
				</div>
			</ViewContainer>
		</section>
	);
};

export default Partners;
