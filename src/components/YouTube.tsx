import { YOUTUBE_URL } from "@/constants";
import { cn } from "@/lib/utils";
import type { GeneralComponent } from "@/types";
import { ArrowUpRight, Play } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "./ui/button";
import { Reveal } from "./ui/reveal";
import { SectionLabel } from "./ui/section-label";
import { ViewContainer } from "./ui/view-container";

const YouTube = ({ className, ...props }: GeneralComponent) => {
	return (
		<section
			id="youtube"
			className={cn(className, "py-8 md:py-12")}
			{...props}
		>
			<ViewContainer>
				<Reveal className="relative isolate overflow-hidden rounded border border-gray-900/15 bg-white px-6 py-9 md:px-12 md:py-14 lg:px-14">
					<div
						aria-hidden
						className="pattern-lines absolute inset-y-0 right-0 -z-10 w-1/2 text-gray-900/[0.09] [mask-image:linear-gradient(to_left,black,transparent)]"
					/>
					<div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between md:gap-12">
						<div className="max-w-2xl">
							<SectionLabel index="01" className="text-gray-600">
								YouTube
							</SectionLabel>
							<h2 className="font-display text-[40px] md:text-[52px] leading-[1.05] font-normal tracking-[-0.01em] mt-5 md:mt-7">
								Learn with me on YouTube
							</h2>
							<p className="text-gray-600 text-lg leading-relaxed mt-4 md:mt-5">
								Free, in-depth courses and tutorials on DevOps,
								cloud native, open source, AI and more. 2
								million developers learn from a curriculum built
								and given away for free, with 75M+ views and
								counting.
							</p>
							<div className="flex flex-col sm:flex-row gap-3 mt-8">
								<Link
									href={`${YOUTUBE_URL}?sub_confirmation=1`}
									target="_blank"
									rel="noreferrer noopener"
									className={cn(
										buttonVariants({
											variant: "default",
											size: "lg",
										}),
									)}
								>
									Subscribe on YouTube
								</Link>
								<Link
									href={`${YOUTUBE_URL}/playlists`}
									target="_blank"
									rel="noreferrer noopener"
									className={cn(
										buttonVariants({
											variant: "outline",
											size: "lg",
										}),
										"group",
									)}
								>
									Browse courses{" "}
									<ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
								</Link>
							</div>
						</div>
						<Link
							href={YOUTUBE_URL}
							target="_blank"
							rel="noreferrer noopener"
							aria-label="Watch on YouTube"
							className="hidden h-28 w-28 shrink-0 items-center justify-center rounded bg-primary-500 text-gray-900 transition-colors duration-300 hover:bg-gray-900 hover:text-white md:flex lg:h-32 lg:w-32"
						>
							<Play className="h-9 w-9 fill-current" />
						</Link>
					</div>
				</Reveal>
			</ViewContainer>
		</section>
	);
};

export default YouTube;
