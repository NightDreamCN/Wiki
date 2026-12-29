<script setup lang="ts">
import { wikitextToHtml, type Options } from 'wikitext2html';

const wikiPediaMap: Record<string, string> = {
	mcw: 'https://zh.minecraft.wiki/w/$1',
	mzh: 'https://mzh.moegirl.org.cn/$1',
	wkp: 'https://zh.wikipedia.org/wiki/$1',
};

const options: Options = {

	linkURLTemplate: (url) => {
		const parts = url.split(':');
		if(parts[0] in wikiPediaMap) return wikiPediaMap[parts[0]].replace('$1', parts[1]);
		else return url;
	}
};

const props = defineProps<{
	banner?: string;
	avatar: string;
	name: string;
	infos?: {
		label: string,
		items: Record<string, string>
	}[];
	footer?: string;
}>();
</script>

<template>
	<table class="infobox">
		<tbody>
			<tr class="infobox-banner">
				<th colspan="3">
					<img class="banner-img" v-if="banner" :src="banner" alt="banner" />
					<span class="banner-title" v-else>{{ name }}</span>
				</th>
			</tr>
			<tr v-if="avatar">
				<td class="infobox-avatar" colspan="3">
					<a :href="avatar">
						<img :src="avatar" :alt="name" :title="name" />
					</a>
				</td>
			</tr>
			<template v-for="i of infos">
				<tr>
					<td class="infobox-infos-title" colspan="3">{{ i.label }}</td>
				</tr>
				<tr class="infobox-infos" v-for="(val, key) in i.items">
					<td class="infobox-info-label">{{ key }}</td>
					<td colspan="2" class="infobox-info-value" v-html="wikitextToHtml(val, options)"></td>
				</tr>
			</template>
			<tr class="infobox-footer">
				<th colspan="3">{{ footer }}</th>
			</tr>
		</tbody>
	</table>
</template>

<style lang="scss" scoped>
.infobox {
	float: inline-end;
	margin-left: 8px;
	width: 280px;
	font-size: 80%;
	overflow: auto;

	.infobox-banner {
		&:has(.banner-img) {
			padding: 0;
			.banner-img {
				margin: 0;
			}
		}
		.banner-title {
			font-weight: bold;
			display: block;
			margin: 1.5rem 0 0;
			letter-spacing: -0.01em;
			line-height: 1.3333333;
			font-size: 1.125rem;
		}
	}

	.infobox-avatar {
		padding: 0;
		img {
			margin: 0;
		}
	}

	.infobox-infos-title, .infobox-info-label {
		font-weight: bold;
		min-width: 4rem;
	}
	tr:has(.infobox-infos-title) {
		background-color: var(--vp-c-bg-alt);
	}

	@media (max-width: 768px) {
		margin: 8px 0;
		float: none;
		width: 100%;
	}
}
</style>
