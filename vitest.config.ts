import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		include: ["src/**/*.{spec,test}.ts"],
		// 渲染层 spec 需要 Astro 容器（pnpm test:render）
		exclude: ["**/node_modules/**", "**/*.render.spec.ts"],
	},
});
