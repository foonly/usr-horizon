import { readFileSync, rmSync, mkdirSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { compilePack, extractPack } from "@foundryvtt/foundryvtt-cli";

const mode = process.argv[2];
if (mode !== "build" && mode !== "unpack") {
	console.error("Usage: node scripts/packs.mjs <build|unpack>");
	process.exit(1);
}

const manifest = JSON.parse(readFileSync(resolve("module.json"), "utf8"));
const packs = manifest.packs || [];

for (const pack of packs) {
	const srcDir = resolve("src/packs", pack.name);
	const outDir = resolve(pack.path);

	if (mode === "unpack") {
		console.log(`Unpacking ${pack.path} -> src/packs/${pack.name}`);
		await extractPack(outDir, srcDir, {
			yaml: true,
			folders: true,
			clean: true,
			log: true,
		});
	} else {
		if (!existsSync(srcDir)) {
			console.warn(`Skipping ${pack.name}: src/packs/${pack.name} not found`);
			continue;
		}
		console.log(`Building src/packs/${pack.name} -> ${pack.path}`);
		rmSync(outDir, { recursive: true, force: true });
		mkdirSync(outDir, { recursive: true });
		await compilePack(srcDir, outDir, {
			yaml: true,
			recursive: true,
			log: true,
		});
	}
}
