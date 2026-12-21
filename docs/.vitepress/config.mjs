import { defineConfig } from "vitepress";

export default defineConfig({
	title: "Horizon",
	description: "A sci-fi setting for the USR tabletop RPG system — 3050 AD",
	lang: "en-US",
	appearance: "dark",
	lastUpdated: true,

	head: [
		["link", { rel: "icon", type: "image/x-icon", href: "/favicon.ico" }],
		["link", { rel: "icon", type: "image/png", sizes: "64x64", href: "/favicon.png" }],
		["link", { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" }],
		["meta", { name: "theme-color", content: "#0b1120" }],
		["meta", { property: "og:title", content: "Horizon — USR Sci-Fi Setting" }],
		[
			"meta",
			{
				property: "og:description",
				content:
					"History, factions, starships, and system rules for the Horizon sci-fi setting.",
			},
		],
	],

	themeConfig: {
		siteTitle: "HORIZON",

		nav: [
			{ text: "Introduction", link: "/introduction" },
			{ text: "History", link: "/a-brief-history" },
			{ text: "Factions", link: "/factions" },
			{ text: "Technology", link: "/technology" },
			{ text: "System", link: "/system" },
			{
				text: "Tools",
				items: [
					{ text: "Interactive Starmap", link: "https://starmap.foonly.dev" },
					{ text: "Space Travel Calculator", link: "https://stc.foonly.dev" },
				],
			},
		],

		sidebar: [
			{
				text: "The Setting",
				items: [
					{ text: "Introduction", link: "/introduction" },
					{ text: "A Brief History", link: "/a-brief-history" },
					{ text: "Factions Overview", link: "/factions" },
					{ text: "Technology", link: "/technology" },
				],
			},
			{
				text: "Major Faction Dossiers",
				items: [
					{ text: "Federation of Core Systems", link: "/federation" },
					{ text: "The Empire of Maestia", link: "/maestia" },
					{ text: "The Alliance of Free Worlds", link: "/alliance" },
					{ text: "The Ethife", link: "/ethife" },
					{ text: "Primus Vexillarius (The Ombra)", link: "/ombra" },
				],
			},
			{
				text: "Rules & Companion Tools",
				items: [
					{ text: "System Variations", link: "/system" },
					{ text: "Equipment & Gear", link: "/equipment" },
					{ text: "Interactive Starmap ↗", link: "https://starmap.foonly.dev" },
					{ text: "Space Travel Calculator ↗", link: "https://stc.foonly.dev" },
				],
			},
		],

		outline: {
			level: [2, 3],
			label: "On this page",
		},

		search: {
			provider: "local",
		},

		socialLinks: [
			{ icon: "github", link: "https://github.com/foonly/usr-horizon" },
		],

		footer: {
			message: "Horizon — A sci-fi setting for the USR RPG system.",
		},
	},
});
