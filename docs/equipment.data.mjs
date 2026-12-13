import { readFileSync } from "node:fs";
import { basename } from "node:path";
import { load as parseYaml } from "js-yaml";

const WEIGHT_TO_KG = 0.453592;

const SPEC_LABELS = {
	pistols: "Pistols",
	rifles: "Rifles",
	shotguns: "Shotguns",
	lasers: "Lasers",
	bows: "Bows",
	thrown: "Thrown",
	heavyWeapons: "Heavy Weapons",
	unarmed: "Unarmed",
	knives: "Knives",
	swords: "Swords",
	axes: "Axes",
	clubs: "Clubs",
	bayonets: "Bayonets",
};

const LETHALITY_LABELS = {
	stun: "Stun",
	light: "Light",
	moderate: "Moderate",
	serious: "Serious",
	deadly: "Deadly",
};

function cleanHtml(html) {
	if (!html || typeof html !== "string") return "";
	return html
		.replace(/\s+data-[a-z0-9-]+="[^"]*"/gi, "")
		.replace(/\s+style=""/gi, "")
		.replace(/\s+class="editor-content"/gi, "")
		.trim();
}

function formatWeightKg(rawWeight) {
	if (typeof rawWeight !== "number" || rawWeight <= 0) return "—";
	const kg = rawWeight * WEIGHT_TO_KG;
	return `${kg >= 10 ? kg.toFixed(1) : kg.toFixed(1)} kg`;
}

function formatLocations(locations = {}) {
	const order = [
		["head", "Head"],
		["torso", "Torso"],
		["arms", "Arms"],
		["legs", "Legs"],
	];
	const active = order.filter(([k]) => Boolean(locations[k])).map(([, l]) => l);
	if (active.length === 4) return "Full Body";
	return active.length ? active.join(", ") : "—";
}

function formatDeflect(die, bonus) {
	if (!die) return bonus ? `+${bonus}` : "—";
	return bonus ? `${die} + ${bonus}` : die;
}

export default {
	watch: ["../src/packs/pack-gear-horizon/**/*.yml"],
	load(watchedFiles) {
		const folders = new Map();
		const rawItems = [];

		for (const file of watchedFiles) {
			const doc = parseYaml(readFileSync(file, "utf8"));
			if (!doc || typeof doc !== "object") continue;
			if (doc._key?.startsWith("!folders!")) {
				folders.set(doc._id, doc.name);
			} else if (doc._key?.startsWith("!items!")) {
				rawItems.push(doc);
			}
		}

		const items = rawItems.map((doc) => {
			const sys = doc.system || {};
			const imgFile =
				typeof doc.img === "string" && doc.img.startsWith("modules/usr-horizon/assets/")
					? decodeURIComponent(basename(doc.img))
					: null;

			return {
				id: doc._id,
				name: doc.name,
				type: doc.type,
				folder: folders.get(doc.folder) || "Other",
				imgFile,
				weight: sys.weight ?? 0,
				weightKg: formatWeightKg(sys.weight),
				description: cleanHtml(sys.description),
				// Ranged / Melee fields
				damage: sys.damage ?? null,
				specialization: SPEC_LABELS[sys.specialization] || sys.specialization || null,
				accuracy: sys.accuracy ?? null,
				penetration: sys.penetration ?? null,
				lethalityModifier: sys.lethalityModifier ?? 0,
				shots: sys.shots ?? null,
				burst: sys.burst ?? null,
				reload: sys.reload ?? null,
				lethality: LETHALITY_LABELS[sys.lethality] || sys.lethality || null,
				quickness: sys.quickness ?? null,
				defenseBonus: sys.defenseBonus ?? null,
				reach: sys.reach ?? null,
				// Armor & Melee shared impact
				cover: sys.cover ?? null,
				impact: sys.impact ?? null,
				deflect: formatDeflect(sys.deflectDie, sys.deflectBonus),
				locations: doc.type === "armor" ? formatLocations(sys.locations) : null,
			};
		});

		const byName = (a, b) => a.name.localeCompare(b.name);

		return {
			ranged: items
				.filter((i) => i.type === "ranged" || i.folder === "Ranged Weapons")
				.sort((a, b) => (a.damage ?? 0) - (b.damage ?? 0) || byName(a, b)),
			melee: items
				.filter((i) => i.type === "melee" || i.folder === "Melee Weapons")
				.sort(byName),
			armor: items
				.filter((i) => i.type === "armor" || i.folder === "Armor")
				.sort((a, b) => (a.weight ?? 0) - (b.weight ?? 0) || byName(a, b)),
			generic: items
				.filter(
					(i) =>
						i.type !== "ranged" &&
						i.type !== "melee" &&
						i.type !== "armor" &&
						i.folder !== "Ranged Weapons" &&
						i.folder !== "Melee Weapons" &&
						i.folder !== "Armor",
				)
				.sort(byName),
		};
	},
};
