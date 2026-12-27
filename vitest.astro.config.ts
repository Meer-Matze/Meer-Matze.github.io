import { getViteConfig } from 'astro/config';

export default getViteConfig({
	test: {
		// 渲染层 spec 专用；Playwright e2e 不在此列
		exclude: ["**/node_modules/**", "src/components/features/**"],
	},
});
