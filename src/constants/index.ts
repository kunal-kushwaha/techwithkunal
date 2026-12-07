import type { FooterLinks, NavLinksType } from "@/types";

export const YOUTUBE_URL = "https://www.youtube.com/@KunalKushwaha";
export const WEMAKEDEVS_URL = "https://wemakedevs.org";
export const CONTACT_EMAIL = "kunal@wemakedevs.org";
export const COLLAB_URL = "https://zcal.co/kunal/collabs";

// Source: https://wemakedevs.org/founder
export const STATS = [
	{ value: "2M+", label: "YouTube subscribers" },
	{ value: "75M+", label: "YouTube views" },
	{ value: "200+", label: "Companies worked with" },
	{ value: "80+", label: "Tech talks & keynotes" },
];

export const NAV_LINKS: NavLinksType = {
	links: [
		{ name: "YouTube", url: "#youtube" },
		{ name: "Sponsorships", url: "#sponsorships" },
		{ name: "Testimonials", url: "#testimonials" },
		{ name: "WeMakeDevs", url: "#wemakedevs" },
		{ name: "Newsletter", url: "#newsletter" },
	],
	cta: { name: "Work with me", url: COLLAB_URL, openInNewPage: true },
};

export const FOOTER_LINKS: FooterLinks = [
	{
		name: "Socials",
		links: [
			{ name: "YouTube", url: YOUTUBE_URL, openInNewPage: true },
			{
				name: "Twitter",
				url: "https://twitter.com/kunalstwt",
				openInNewPage: true,
			},
			{
				name: "LinkedIn",
				url: "https://www.linkedin.com/in/kunal-kushwaha/",
				openInNewPage: true,
			},
			{
				name: "Instagram",
				url: "https://www.instagram.com/kunalsig/",
				openInNewPage: true,
			},
		],
	},
	{
		name: "Other",
		links: [
			{
				name: "GitHub",
				url: "https://github.com/kunal-kushwaha",
				openInNewPage: true,
			},
			{
				name: "Bluesky",
				url: "https://bsky.app/profile/techwithkunal.com",
				openInNewPage: true,
			},
			{
				name: "Credly",
				url: "https://www.credly.com/users/kunalkushwaha/badges",
				openInNewPage: true,
			},
			{
				name: "YouTube Hindi",
				url: "https://www.youtube.com/@KunalHindi",
				openInNewPage: true,
			},
		],
	},
	{
		name: "WeMakeDevs",
		links: [
			{ name: "Website", url: WEMAKEDEVS_URL, openInNewPage: true },
			{
				name: "Hackathons",
				url: "https://wemakedevs.org/hackathons",
				openInNewPage: true,
			},
			{
				name: "Discord",
				url: "https://discord.gg/wemakedevs",
				openInNewPage: true,
			},
			{
				name: "YouTube",
				url: "https://youtube.com/@WeMakeDevs",
				openInNewPage: true,
			},
		],
	},
];
