import Image from "next/image";
import Link from "next/link";
import { logoTypeLight } from "@/assets";
import { FOOTER_LINKS } from "@/constants";
import { cn } from "@/lib/utils";
import type { FooterProps } from "@/types";
import { ViewContainer } from "./ui/view-container";

const Footer = ({ className, ...props }: FooterProps) => {
	return (
		<footer
			className={cn(
				className,
				"pt-10 md:pt-12 lg:pt-14 pb-6 md:pb-8 lg:pb-10 bg-gray-900 text-gray-200",
			)}
			{...props}
		>
			<ViewContainer className="">
				<div className="flex justify-between items-start gap-14 md:gap-10 flex-col md:flex-row">
					<div className="">
						<Image
							src={logoTypeLight}
							alt="Kunal Kushwaha"
							className="w-40 md:w-48 lg:w-52"
						/>
						<Link
							href="mailto:kunal@wemakedevs.org"
							className="text-gray-400 mt-4 block w-fit transition-colors duration-300 hover:text-white"
						>
							kunal@wemakedevs.org
						</Link>
					</div>
					<div className="grid gap-5 grid-cols-2 md:grid-cols-3 w-full md:w-[70%] lg:w-[60%]">
						{FOOTER_LINKS.map((section, key) => (
							// biome-ignore lint/suspicious/noArrayIndexKey: static list that never reorders
							<div key={key} className="space-y-4">
								<h3 className="text-gray-400 font-mono font-normal text-xs uppercase tracking-[0.14em]">
									{section.name}
								</h3>
								<ul className="space-y-3">
									{section.links.map((link, key) => (
										<li
											// biome-ignore lint/suspicious/noArrayIndexKey: static list that never reorders
											key={key}
											className="font-medium text-base"
										>
											<Link
												href={link.url}
												className="relative z-0 text-gray-300 transition-colors duration-300 hover:text-white before:absolute before:z-10 before:w-full before:h-[2px] before:bg-primary-500 before:-bottom-0.5 before:left-0 before:scale-x-0 hover:before:scale-x-100 before:transition-transform before:duration-300 before:origin-left"
												target={
													link.openInNewPage
														? "_blank"
														: ""
												}
												rel={
													link.openInNewPage
														? "noreferrer noopener"
														: ""
												}
											>
												{link.name}
											</Link>
											{link.isNew && (
												<p className="inline-block rounded-sm py-0.5 px-2 bg-primary-500 text-gray-900 text-xs font-medium ml-2">
													New
												</p>
											)}
										</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</div>
				<div className="border-t border-white/10 pt-8 mt-12">
					<p className="text-gray-400 font-mono text-xs uppercase tracking-[0.12em]">
						© {new Date().getFullYear()} Kunal Kushwaha. All rights
						reserved.
					</p>
				</div>
			</ViewContainer>
		</footer>
	);
};

export default Footer;
