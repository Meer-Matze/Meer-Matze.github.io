import { defineConfig } from "vitest/config";

export default defineConfig({
	test: {
		include: ["src/**/*.{spec,test}.ts"],
		// Playwright 的 e2e spec 不归 vitest 管
		exclude: ["**/node_modules/**", "src/components/features/**"],
	},
});
