import { WEMAKEDEVS_URL } from "@/constants";
import { cn } from "@/lib/utils";
import type { GeneralComponent } from "@/types";
import { ArrowUpRight, Users } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "./ui/button";
import { Icon } from "./ui/icon";
import { ViewContainer } from "./ui/view-container";

const WeMakeDevs = ({ className, ...props }: GeneralComponent) => {
	return (
		<section
			id="wemakedevs"
			className={cn(className, "py-16 md:py-20 lg:py-24")}
			{...props}
		>
			<ViewContainer className="flex flex-col md:flex-row gap-8 md:gap-12 md:items-center">
				<div className="flex-1">
					<Icon>
						<Users />
					</Icon>
					<h2 className="text-3xl font-semibold mt-4 md:mt-6">
						WeMakeDevs
					</h2>
					<p className="text-gray-500 text-lg md:text-[20px] mt-3 md:mt-5">
						The community I founded, now 200,000+ builders across 40
						countries, with hackathons and meetups running on the
						ground in 11 cities. We help great developer tools reach
						the builders who will shape the future.
					</p>
				</div>
				<div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-3">
					<Link
						href={WEMAKEDEVS_URL}
						target="_blank"
						rel="noreferrer noopener"
						className={cn(
							buttonVariants({ variant: "default", size: "lg" }),
							"gap-2",
						)}
					>
						Visit WeMakeDevs <ArrowUpRight className="w-4 h-4" />
					</Link>
					<Link
						href="https://discord.gg/wemakedevs"
						target="_blank"
						rel="noreferrer noopener"
						className={cn(
							buttonVariants({ variant: "outline", size: "lg" }),
						)}
					>
						Join the Discord
					</Link>
				</div>
			</ViewContainer>
		</section>
	);
};

export default WeMakeDevs;
