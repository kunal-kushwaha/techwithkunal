import {
	bootdevLogo,
	kodecloudLogo,
	komodorLogo,
	kubesphereLogo,
	riseinLogo,
	slashdataLogo,
	streamLogo,
	teleportLogo,
	wilcoLogo,
} from "@/assets/testimonials";
import Image from "next/image";

const logos = [
	{ name: "Teleport", img: teleportLogo },
	{ name: "Kode Kloud", img: kodecloudLogo },
	{ name: "Stream", img: streamLogo },
	{ name: "Boot Dev", img: bootdevLogo },
	{ name: "Kubesphere", img: kubesphereLogo },
	{ name: "Komodor", img: komodorLogo },
	{ name: "Wilco", img: wilcoLogo },
	{ name: "Rise in", img: riseinLogo },
	{ name: "Slash Data", img: slashdataLogo },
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
							<li key={logo.name} className="mx-7 md:mx-10">
								<Image
									src={logo.img}
									alt={copy === 0 ? logo.name : ""}
									className="h-7 md:h-8 w-auto max-w-[140px] object-contain opacity-70 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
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
