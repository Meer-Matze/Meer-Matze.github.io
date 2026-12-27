import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		include: ["src/**/*.{spec,test}.ts"],
		// Playwright 的 e2e spec 不归 vitest 管；渲染层 spec 需要 Astro 容器（pnpm test:render）
		exclude: ["**/node_modules/**", "src/components/features/**", "**/*.render.spec.ts"],
	},
});
