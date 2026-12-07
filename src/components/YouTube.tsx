import { YOUTUBE_URL } from "@/constants";
import { cn } from "@/lib/utils";
import type { GeneralComponent } from "@/types";
import { ArrowUpRight, Youtube } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "./ui/button";
import { Icon } from "./ui/icon";
import { ViewContainer } from "./ui/view-container";

const YouTube = ({ className, ...props }: GeneralComponent) => {
	return (
		<section
			id="youtube"
			className={cn(className, "py-16 md:py-20 lg:py-24 bg-gray-50")}
			{...props}
		>
			<ViewContainer className="flex flex-col md:flex-row gap-8 md:gap-12 md:items-center">
				<div className="flex-1">
					<Icon>
						<Youtube />
					</Icon>
					<h2 className="text-3xl font-semibold mt-4 md:mt-6">
						Learn with me on YouTube
					</h2>
					<p className="text-gray-500 text-lg md:text-[20px] mt-3 md:mt-5">
						Free, in-depth courses and tutorials on DevOps, cloud
						native, open source, AI and more. 2 million developers
						learn from a curriculum built and given away for free,
						with 75M+ views and counting.
					</p>
				</div>
				<div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3">
					<Link
						href={`${YOUTUBE_URL}?sub_confirmation=1`}
						target="_blank"
						rel="noreferrer noopener"
						className={cn(
							buttonVariants({ variant: "default", size: "lg" }),
						)}
					>
						Subscribe on YouTube
					</Link>
					<Link
						href={`${YOUTUBE_URL}/playlists`}
						target="_blank"
						rel="noreferrer noopener"
						className={cn(
							buttonVariants({ variant: "outline", size: "lg" }),
							"gap-2",
						)}
					>
						Browse courses <ArrowUpRight className="w-4 h-4" />
					</Link>
				</div>
			</ViewContainer>
		</section>
	);
};

export default YouTube;
