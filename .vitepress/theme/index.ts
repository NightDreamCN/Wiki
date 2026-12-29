// https://vitepress.dev/guide/custom-theme
import { h } from 'vue';
import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import Components from '../../.components';
import Giscus, { type GiscusProps } from '@giscus/vue';
import './style.scss';

export default {
	extends: DefaultTheme,
	Layout: () => {
		const giscusConfig: GiscusProps = {
			repo: 'NightDreamCN/Wiki',
			repoId: 'R_kgDOWmO3zQ',
			category: 'Comment',
			categoryId: 'DIC_kwDOWmO3zc4DOqaB',
			mapping: 'title',
			strict: '1',
			reactionsEnabled: '1',
			inputPosition: 'top',
			theme: 'preferred_color_scheme',
			lang: import.meta.env.SSR? 'zh-Hans': document.documentElement.lang || navigator.language,
			loading: 'lazy'
		};
		return h(DefaultTheme.Layout, null, {
			'doc-footer-before': () => h(Giscus, giscusConfig)
		});
	},
	enhanceApp({ app, router, siteData }) {
		Object.entries(Components).forEach(([name, comp]) => app.component(name, comp));
	}
} satisfies Theme;
