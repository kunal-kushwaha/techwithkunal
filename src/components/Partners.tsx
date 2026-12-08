import Link from "next/link";
import {
	accomplishLogo,
	cerebrasLogo,
	coderabbitLogo,
	coralLogo,
	kubesphereLogo,
	metaLogo,
	riseinLogo,
	tamboLogo,
	teleportLogo,
	wilcoLogo,
	zeropsLogo,
	zohoLogo,
} from "@/assets/logos";
import {
	accomplishAuthor,
	cerebrasAuthor,
	coderabbitAuthor,
	coralAuthor,
	kubesphereAuthor,
	metaAuthor,
	riseinAuthor,
	tamboAuthor,
	teleportAuthor,
	wilcoAuthor,
	zeropsAuthor,
	zohoAuthor,
} from "@/assets/testimonials";
import { COLLAB_URL, CONTACT_EMAIL } from "@/constants";
import { cn } from "@/lib/utils";
import type { PartnerData } from "@/types";
import { PartnerCard } from "./PartnerCard";
import { buttonVariants } from "./ui/button";
import { Reveal } from "./ui/reveal";
import { SectionLabel } from "./ui/section-label";
import { ViewContainer } from "./ui/view-container";

// Sources: the testimonials on techwithkunal.com and wemakedevs.org.
const partnersData: PartnerData[] = [
	{
		image: cerebrasAuthor,
		logo: cerebrasLogo,
		author: "Sarah Chieng",
		role: "Head of DevX, Cerebras",
		name: "Cerebras",
		quote: "5,500+ participants and 7,000+ API signups in a single hackathon. The energy from the community was unreal, and developers picked up Cerebras tech incredibly fast.",
	},
	{
		image: metaAuthor,
		logo: metaLogo,
		author: "Yash Khare",
		role: "Partner Engineer, GenAI, Meta",
		name: "Meta",
		quote: "A fantastic platform for developers to showcase their skills and learn from each other. A great opportunity to share hackathon strategies and AI career advice with an eager community.",
	},
	{
		image: teleportAuthor,
		logo: teleportLogo,
		author: "Kateryna Ivashchenko",
		name: "Teleport",
		quote: "Partnering with Kunal and his community was one of the highlights for the Teleport team this year. The quality of content is top-notch, the community engagement is very high, and the ROI is there to prove it. It brought in 10K+ new web sessions and 100+ downloads with majority being new users.",
	},
	{
		image: coderabbitAuthor,
		logo: coderabbitLogo,
		author: "Aravind Putrevu",
		role: "VP of Growth, CodeRabbit",
		name: "CodeRabbit",
		quote: "Developers tried CodeRabbit, loved it, and told others about it. The awareness we gained in the developer community was beyond anything we expected. The community genuinely cared about what we're building.",
	},
	{
		image: tamboAuthor,
		logo: tamboLogo,
		author: "Michael Magan",
		role: "CEO, Tambo",
		name: "Tambo",
		quote: "7,000+ GitHub stars in a single week and thousands of active builders in our Discord. The quality of projects was incredible. They don't just run events, they build movements.",
	},
	{
		image: kubesphereAuthor,
		logo: kubesphereLogo,
		author: "Yun Li",
		name: "Kubesphere",
		quote: "It's been a great feeling to collaborate with Kunal and his community, and he has made the entire process a pleasure. Kunal has made great contributions to letting more people know the benefits of our services and increase our user base. We got over 11K stars and 5K signups.",
	},
	{
		image: accomplishAuthor,
		logo: accomplishLogo,
		author: "Or Hiltch",
		role: "CEO, Accomplish",
		name: "Accomplish",
		quote: "5,000+ GitHub stars in a week and a flood of PRs from real contributors. Bugs squashed and new features shipped faster than we ever imagined.",
	},
	{
		image: zohoAuthor,
		logo: zohoLogo,
		author: "Sanjana Apparao",
		role: "Developer Engagement, Zoho",
		name: "Zoho",
		quote: "The energy from the community was infectious. The enthusiasm, conversations, and genuine passion for technology made the WeMakeDevs meetup in Belgium a memorable one for us.",
	},
	{
		image: coralAuthor,
		logo: coralLogo,
		author: "James Summerfield",
		role: "Co-founder & CTO, Coral",
		name: "Coral",
		quote: "5,000+ participants, a massive spike in GitHub stars, and 270 merged PRs of real, production-ready features. One of our most successful GTM initiatives to date.",
	},
	{
		image: riseinAuthor,
		logo: riseinLogo,
		author: "Ankit Raj",
		name: "Rise in",
		quote: "He delivered more than he promised. I am absolutely happy and would keep working with him on a regular basis. It brought in 2000+ signups for our web3 bootcamp!",
	},
	{
		image: zeropsAuthor,
		logo: zeropsLogo,
		author: "Francesco Ciulla",
		role: "Head of Developer Relations, Zerops",
		name: "Zerops",
		quote: "In just three days: 1,000+ new sign-ups, 10,000+ build and deployment pipelines, and 250+ valid projects. A great real-world stress test for the platform.",
	},
	{
		image: wilcoAuthor,
		logo: wilcoLogo,
		author: "Alexandra Macias",
		name: "Wilco",
		quote: "It was extremely successful. We got around 1700 signups through our campaigns. Thank you for everything, Kunal. You have a wonderful community.",
	},
];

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
					{partnersData.map((partner, index) => (
						<Reveal
							key={partner.author}
							delay={(index % 3) * 100}
							className="mb-6 break-inside-avoid"
						>
							<PartnerCard partner={partner} />
						</Reveal>
					))}
				</div>
			</ViewContainer>
		</section>
	);
};

export default Partners;
