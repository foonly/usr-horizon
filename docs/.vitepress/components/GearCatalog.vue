<script setup>
import { data } from "../../equipment.data.mjs";

const assetModules = import.meta.glob("../../../assets/*.webp", {
	eager: true,
	import: "default",
});

const iconsByName = new Map();
for (const [path, url] of Object.entries(assetModules)) {
	const name = path.split("/").pop();
	if (name) iconsByName.set(name, url);
}

const getIcon = (imgFile) => (imgFile ? iconsByName.get(imgFile) || null : null);
</script>

<template>
	<div class="gear-catalog">
		<section v-if="data.ranged.length" class="gear-section">
			<h2 id="ranged-weapons">Ranged Weapons</h2>
			<div class="gear-grid">
				<article v-for="item in data.ranged" :key="item.id" class="gear-card">
					<div class="gear-header">
						<img
							v-if="getIcon(item.imgFile)"
							:src="getIcon(item.imgFile)"
							:alt="item.name"
							class="gear-icon"
						/>
						<div class="gear-title-wrap">
							<h3 class="gear-name">{{ item.name }}</h3>
							<span v-if="item.specialization" class="gear-badge">
								{{ item.specialization }}
							</span>
						</div>
					</div>
					<dl class="gear-stats">
						<div><dt>Damage</dt><dd>{{ item.damage }}</dd></div>
						<div><dt>Accuracy</dt><dd>{{ item.accuracy }}</dd></div>
						<div><dt>Penetration</dt><dd>{{ item.penetration }}</dd></div>
						<div v-if="item.lethalityModifier">
							<dt>Lethality</dt><dd>+{{ item.lethalityModifier }}</dd>
						</div>
						<div><dt>Shots</dt><dd>{{ item.shots }}</dd></div>
						<div v-if="item.burst"><dt>Burst</dt><dd>{{ item.burst }}</dd></div>
						<div><dt>Reload</dt><dd>{{ item.reload }}</dd></div>
						<div><dt>Weight</dt><dd>{{ item.weightKg }}</dd></div>
					</dl>
					<div
						v-if="item.description"
						class="gear-desc"
						v-html="item.description"
					></div>
				</article>
			</div>
		</section>

		<section v-if="data.melee.length" class="gear-section">
			<h2 id="melee-weapons">Melee Weapons</h2>
			<div class="gear-grid">
				<article v-for="item in data.melee" :key="item.id" class="gear-card">
					<div class="gear-header">
						<img
							v-if="getIcon(item.imgFile)"
							:src="getIcon(item.imgFile)"
							:alt="item.name"
							class="gear-icon"
						/>
						<div class="gear-title-wrap">
							<h3 class="gear-name">{{ item.name }}</h3>
							<span v-if="item.specialization" class="gear-badge">
								{{ item.specialization }}
							</span>
						</div>
					</div>
					<dl class="gear-stats">
						<div v-if="item.damage !== null"><dt>Damage</dt><dd>{{ item.damage }}</dd></div>
						<div v-if="item.lethality"><dt>Lethality</dt><dd>{{ item.lethality }}</dd></div>
						<div v-if="item.quickness !== null"><dt>Quickness</dt><dd>{{ item.quickness }}</dd></div>
						<div v-if="item.impact !== null"><dt>Impact</dt><dd>{{ item.impact }}</dd></div>
						<div v-if="item.defenseBonus !== null"><dt>Defense</dt><dd>{{ item.defenseBonus }}</dd></div>
						<div v-if="item.reach !== null"><dt>Reach</dt><dd>{{ item.reach }}</dd></div>
						<div><dt>Weight</dt><dd>{{ item.weightKg }}</dd></div>
					</dl>
					<div
						v-if="item.description"
						class="gear-desc"
						v-html="item.description"
					></div>
				</article>
			</div>
		</section>

		<section v-if="data.armor.length" class="gear-section">
			<h2 id="armor">Armor</h2>
			<div class="gear-grid">
				<article v-for="item in data.armor" :key="item.id" class="gear-card">
					<div class="gear-header">
						<img
							v-if="getIcon(item.imgFile)"
							:src="getIcon(item.imgFile)"
							:alt="item.name"
							class="gear-icon"
						/>
						<div class="gear-title-wrap">
							<h3 class="gear-name">{{ item.name }}</h3>
							<span class="gear-badge">{{ item.locations }}</span>
						</div>
					</div>
					<dl class="gear-stats">
						<div><dt>Cover</dt><dd>{{ item.cover }}</dd></div>
						<div><dt>Impact</dt><dd>{{ item.impact }}</dd></div>
						<div><dt>Deflect</dt><dd>{{ item.deflect }}</dd></div>
						<div><dt>Weight</dt><dd>{{ item.weightKg }}</dd></div>
					</dl>
					<div
						v-if="item.description"
						class="gear-desc"
						v-html="item.description"
					></div>
				</article>
			</div>
		</section>

		<section v-if="data.generic.length" class="gear-section">
			<h2 id="general-gear">General Equipment</h2>
			<div class="gear-grid gear-grid--wide">
				<article v-for="item in data.generic" :key="item.id" class="gear-card">
					<div class="gear-header">
						<img
							v-if="getIcon(item.imgFile)"
							:src="getIcon(item.imgFile)"
							:alt="item.name"
							class="gear-icon"
						/>
						<div class="gear-title-wrap">
							<h3 class="gear-name">{{ item.name }}</h3>
							<span class="gear-badge">{{ item.weightKg }}</span>
						</div>
					</div>
					<div
						v-if="item.description"
						class="gear-desc"
						v-html="item.description"
					></div>
				</article>
			</div>
		</section>
	</div>
</template>

<style scoped>
.gear-section {
	margin-top: 2rem;
}

.gear-grid {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
	gap: 1rem;
	margin-top: 1rem;
}

.gear-grid--wide {
	grid-template-columns: 1fr;
}

.gear-card {
	background: var(--vp-c-bg-soft);
	border: 1px solid var(--vp-c-divider);
	border-radius: 10px;
	padding: 1rem;
	display: flex;
	flex-direction: column;
	gap: 0.75rem;
}

.gear-header {
	display: flex;
	align-items: center;
	gap: 0.85rem;
}

.gear-icon {
	width: 56px;
	height: 56px;
	object-fit: cover;
	border-radius: 8px;
	border: 1px solid var(--vp-c-divider);
	margin: 0 !important;
	box-shadow: none !important;
	flex-shrink: 0;
}

.gear-title-wrap {
	min-width: 0;
}

.gear-name {
	margin: 0 !important;
	font-size: 1.05rem;
	line-height: 1.3;
	border: none !important;
	padding: 0 !important;
}

.gear-badge {
	display: inline-block;
	margin-top: 0.25rem;
	font-size: 0.72rem;
	font-family: var(--vp-font-family-mono);
	text-transform: uppercase;
	letter-spacing: 0.04em;
	padding: 0.1rem 0.45rem;
	border-radius: 999px;
	background: var(--vp-c-brand-soft);
	color: var(--vp-c-brand-1);
}

.gear-stats {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(76px, 1fr));
	gap: 0.45rem;
	margin: 0;
	padding-top: 0.5rem;
	border-top: 1px solid var(--vp-c-divider);
}

.gear-stats div {
	background: var(--vp-c-bg);
	border: 1px solid var(--vp-c-divider);
	border-radius: 6px;
	padding: 0.3rem 0.45rem;
}

.gear-stats dt {
	font-size: 0.65rem;
	font-family: var(--vp-font-family-mono);
	text-transform: uppercase;
	color: var(--vp-c-text-3);
	margin: 0;
}

.gear-stats dd {
	font-size: 0.88rem;
	font-weight: 700;
	color: var(--vp-c-text-1);
	margin: 0.05rem 0 0;
}

.gear-desc {
	font-size: 0.88rem;
	color: var(--vp-c-text-2);
	line-height: 1.55;
	border-top: 1px solid var(--vp-c-divider);
	padding-top: 0.6rem;
}

.gear-desc :deep(p:first-child) {
	margin-top: 0;
}

.gear-desc :deep(p:last-child),
.gear-desc :deep(ul:last-child) {
	margin-bottom: 0;
}
</style>
