import { cn } from "@/lib/utils";
import type { NewsletterProps } from "@/types";
import { Reveal } from "./ui/reveal";
import { SectionLabel } from "./ui/section-label";
import { ViewContainer } from "./ui/view-container";

const Newsletter = ({ className, ...props }: NewsletterProps) => {
	return (
		<section
			id="newsletter"
			className={cn(className, "pb-20 md:pb-28")}
			{...props}
		>
			<ViewContainer>
				<Reveal className="relative isolate overflow-hidden rounded border border-gray-900/15 bg-white p-6 md:p-12 lg:p-14">
					<div
						aria-hidden
						className="pattern-dots absolute bottom-0 left-0 -z-10 h-40 w-1/2 text-gray-900/[0.16] [mask-image:radial-gradient(ellipse_at_bottom_left,black,transparent_70%)]"
					/>
					<div className="flex flex-col md:flex-row gap-8 md:gap-12 md:items-center">
						<div className="flex-1 w-full">
							<SectionLabel index="05" className="text-gray-600">
								Newsletter
							</SectionLabel>
							<h2 className="font-display text-[40px] md:text-[52px] leading-[1.05] font-normal tracking-[-0.01em] mt-5 md:mt-7">
								Join the newsletter
							</h2>
							<p className="text-gray-600 text-lg leading-relaxed mt-3 md:mt-4">
								Get the latest insights and updates straight to
								your inbox.
							</p>
						</div>
						<div className="flex-1 w-full">
							<iframe
								src="https://techwithkunal.substack.com/embed"
								width="100%"
								style={{ background: "white" }}
								frameBorder="0"
								scrolling="no"
								title="Newsletter subscription form"
							/>
						</div>
					</div>
				</Reveal>
			</ViewContainer>
		</section>
	);
};

export default Newsletter;
