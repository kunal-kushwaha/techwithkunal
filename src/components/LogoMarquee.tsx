import Image, { type StaticImageData } from "next/image";
import {
	anthropicLogo,
	awsLogo,
	brightdataLogo,
	cerebrasLogo,
	clineLogo,
	coderabbitLogo,
	githubLogo,
	kestraLogo,
	kubesphereLogo,
	metaLogo,
	openaiLogo,
	sarvamLogo,
	teleportLogo,
	togetheraiLogo,
	zohoLogo,
} from "@/assets/logos";

/**
 * Every logo is drawn at the same width; `scale` evens out the optical weight
 * of marks with different proportions (a square mark reads heavier than a
 * long wordmark). Biggest names first, since they are read before the strip
 * has moved.
 */
const logos: { name: string; img: StaticImageData; scale: number }[] = [
	{ name: "GitHub", img: githubLogo, scale: 0.9 },
	{ name: "Meta", img: metaLogo, scale: 1 },
	{ name: "AWS", img: awsLogo, scale: 0.55 },
	{ name: "OpenAI", img: openaiLogo, scale: 0.85 },
	{ name: "Anthropic", img: anthropicLogo, scale: 1.25 },
	{ name: "Zoho", img: zohoLogo, scale: 0.7 },
	{ name: "Cerebras", img: cerebrasLogo, scale: 0.8 },
	{ name: "Teleport", img: teleportLogo, scale: 1 },
	{ name: "Together AI", img: togetheraiLogo, scale: 1.1 },
	{ name: "CodeRabbit", img: coderabbitLogo, scale: 1.2 },
	{ name: "Sarvam", img: sarvamLogo, scale: 0.8 },
	{ name: "KubeSphere", img: kubesphereLogo, scale: 1 },
	{ name: "Bright Data", img: brightdataLogo, scale: 1 },
	{ name: "Cline", img: clineLogo, scale: 0.9 },
	{ name: "Kestra", img: kestraLogo, scale: 1 },
];

const LogoMarquee = () => {
	return (
		<div className="group mask-fade-x overflow-hidden">
			<div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
				{[0, 1].map(copy => (
					<ul
						key={copy}
						aria-hidden={copy === 1}
						className="flex shrink-0 items-center"
					>
						{logos.map(logo => (
							<li
								key={logo.name}
								className="mx-6 flex h-10 items-center md:mx-8"
							>
								<Image
									src={logo.img}
									alt={copy === 0 ? logo.name : ""}
									sizes="112px"
									className="w-24 md:w-28 opacity-70 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
									style={{
										transform: `scale(${logo.scale})`,
									}}
								/>
							</li>
						))}
					</ul>
				))}
			</div>
		</div>
	);
};

export default LogoMarquee;
