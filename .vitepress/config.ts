import { defineConfig } from 'vitepress';

// https://vitepress.dev/reference/site-config
export default defineConfig({
	title: 'NightDreamCN Wiki',
	description: 'NightDreamCN 官方百科',
	cleanUrls: true,
	lang: 'zh-Hans',
	head: [
		['link', { rel: 'icon', type: 'image/webp', href: '/favicon.webp' }]
	],
	themeConfig: {
		// https://vitepress.dev/reference/default-theme-config
		externalLinkIcon: true,

		lastUpdated: {
			text: '上次更新于'
		},

		nav: [
			{ text: '关于', items: [
				{ text: '我', link: '/关于/我' },
			] },
			{ text: 'OC', items: [
				{ text: '晚梦酱', link: '/角色/晚梦酱' },
				{ text: '晚酱', link: '/角色/晚酱' },
			] }
		],

		navMenuLabel: '导航栏',

		socialLinks: [
			{ icon: 'github', link: 'https://github.com/NightDreamCN/Wiki' }
		],

		outline: {
			label: '目录',
			level: [2, 3]
		},

		search: {
			options: {
				translations: {
					button: {
						buttonAriaLabel: '搜索',
						buttonText: '搜索'
					},
					modal: {
						footer: {
							selectText: '选择',
							selectKeyAriaLabel: 'Enter 键',
							navigateText: '切换',
							navigateUpKeyAriaLabel: '向上箭头',
							navigateDownKeyAriaLabel: '向下箭头',
							closeText: '关闭',
							closeKeyAriaLabel: 'Esc 键',
						}
					}
				}
			},
			provider: 'local'
		},

		editLink: {
			pattern: 'https://github.com/NightDreamCN/Wiki/edit/main/:path',
			text: '在GitHub编辑此页'
		},

		footer: {
			copyright: 'Copyright © 2026-present LateChan Wiki',
			message: '除非另有声明，本网站内容采用 CC BY-NC 4.0 授权<br>Powered by VitePress, Theme by LateChan'
		},

		notFound: {
			title: '页面未找到',
			quote: '但如果你不改变方向，并且继续寻找，你可能最终会到达你所前往的地方。',
			linkLabel: '前往首页',
			linkText: '带我回首页'
		},

		langMenuLabel: '多语言',
		returnToTopLabel: '回到顶部',
		sidebarMenuLabel: '菜单',
		darkModeSwitchLabel: '主题',
		lightModeSwitchTitle: '切换到浅色模式',
		darkModeSwitchTitle: '切换到深色模式',
		skipToContentLabel: '跳转到内容'
	}
});
