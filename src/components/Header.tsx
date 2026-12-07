import { cn } from "@/lib/utils";
import type {
	GeneralComponentWithChild,
	HeaderCtaProps,
	HeaderDescriptionProps,
	HeaderImageProps,
	HeaderProps,
	HeaderTitleProps,
} from "@/types";
import Image from "next/image";
import { ViewContainer } from "./ui/view-container";

const Header = ({ className, children, ...props }: HeaderProps) => {
	return (
		<header
			className={cn(className, "pt-8 pb-12 md:pt-14 md:pb-16 lg:py-20")}
			{...props}
		>
			<ViewContainer className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-center lg:gap-16 xl:gap-20">
				{children}
			</ViewContainer>
		</header>
	);
};

/** The text column of the header. */
const HeaderContent = ({
	className,
	children,
	...props
}: GeneralComponentWithChild) => {
	return (
		<div className={cn("flex flex-col", className)} {...props}>
			{children}
		</div>
	);
};

const HeaderEyebrow = ({
	className,
	children,
	...props
}: GeneralComponentWithChild) => {
	return (
		<p
			className={cn(
				className,
				"mb-5 md:mb-7 flex items-center gap-3 font-mono text-[11px] md:text-xs uppercase tracking-[0.14em] text-gray-600 animate-fade-up",
			)}
			{...props}
		>
			<span className="h-px w-8 shrink-0 bg-primary-500" aria-hidden />
			{children}
		</p>
	);
};

const HeaderTitle = ({ className, children, ...props }: HeaderTitleProps) => {
	return (
		<h1
			className={cn(
				className,
				"font-display font-normal text-gray-900 text-balance max-[360px]:text-[34px] text-[38px] leading-[1.08] md:text-[52px] xl:text-[60px] tracking-[-0.01em] animate-fade-up [animation-delay:80ms]",
			)}
			{...props}
		>
			{children}
		</h1>
	);
};

/** An emphasised word in the title, set in italic. */
const HeaderAccent = ({ children }: { children: React.ReactNode }) => {
	return <em className="italic">{children}</em>;
};

const HeaderDescription = ({
	className,
	children,
	...props
}: HeaderDescriptionProps) => {
	return (
		<p
			className={cn(
				className,
				"text-base lg:text-lg leading-relaxed lg:leading-relaxed text-gray-600 mt-6 md:mt-8 max-w-[640px] animate-fade-up [animation-delay:160ms]",
			)}
			{...props}
		>
			{children}
		</p>
	);
};

const HeaderCta = ({ className, children, ...props }: HeaderCtaProps) => {
	return (
		<div
			className={cn(
				className,
				"flex gap-3 flex-col-reverse sm:flex-row mt-8 md:mt-10 animate-fade-up [animation-delay:240ms]",
			)}
			{...props}
		>
			{children}
		</div>
	);
};

const HeaderImage = ({
	className,
	src,
	alt,
	children,
	...props
}: HeaderImageProps) => {
	return (
		<figure
			className={cn(
				className,
				"relative order-first w-40 md:w-56 lg:order-none lg:w-full animate-fade-up [animation-delay:120ms]",
			)}
			{...props}
		>
			<div
				aria-hidden
				className="pattern-dots absolute -right-5 -top-5 -z-10 h-28 w-28 text-gray-900/30 lg:-right-8 lg:-top-8 lg:h-44 lg:w-44"
			/>
			<div
				aria-hidden
				className="pattern-lines absolute -bottom-5 -left-5 -z-10 hidden h-32 w-32 text-primary-500/60 lg:block lg:bottom-11 lg:-left-8"
			/>
			<div className="rounded border border-gray-900/15 bg-white p-2">
				<Image
					src={src}
					alt={alt}
					width={760}
					height={950}
					priority
					className="aspect-[4/5] w-full rounded-sm object-cover"
				/>
			</div>
			{children && (
				<figcaption className="mt-8 hidden justify-between border-t border-gray-900/15 pt-4 font-mono text-xs uppercase tracking-[0.14em] text-gray-500 lg:flex">
					{children}
				</figcaption>
			)}
		</figure>
	);
};

export {
	Header,
	HeaderContent,
	HeaderEyebrow,
	HeaderTitle,
	HeaderAccent,
	HeaderDescription,
	HeaderCta,
	HeaderImage,
};
