// 渲染层测试（需要 Astro 容器编译 .astro，走 vitest.astro.config.ts：pnpm test:render）
// 覆盖 P2 评审发现的问题：单 run 彩色文字曾被 isPlainLine 误判为纯文本而丢失颜色；
// 内层 <tspan> 缺 class="f" 时 theme.css 的 fill 规则不会着色。
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import Diagram from "./Diagram.astro";

const spanText = [
	"2",
	{ t: "k", sup: true },
	" 个页面，指针 ",
	{ t: "PTBR", bold: true, color: "blue" },
] as const;

describe("Diagram.astro 渲染（Span）", () => {
	let container: Awaited<ReturnType<typeof AstroContainer.create>>;
	beforeAll(async () => {
		container = await AstroContainer.create();
	});

	const renderText = async (text: unknown) =>
		container.renderToString(Diagram, {
			props: {
				width: 200,
				height: 80,
				texts: [{ at: [100, 40], text }] as never,
			},
		});

	it("纯字符串行：纯 tspan，无嵌套、无 class（与旧产物结构一致）", async () => {
		const html = await renderText("hello");
		expect(html).toContain('<tspan x="100" y="44.55">hello</tspan>');
		expect(html).not.toContain("<tspan><tspan");
	});

	it("单 run 彩色文字：不得被当作纯文本（颜色丢失回归）", async () => {
		const html = await renderText([{ t: "PTBR", color: "blue" }]);
		// isPlainLine 必须比较颜色 → 走富文本分支；内层 tspan 带 class="f" 与明暗变量
		expect(html).toContain('class="f"');
		expect(html).toMatch(/--fill-l:oklch\(0\.60 0\.15 250\)/);
		expect(html).toMatch(/--fill-d:oklch\(0\.60 0\.15 250\)/);
		expect(html).toContain(">PTBR</tspan>");
	});

	it("多 run：sub/sup 的 dy 相邻复位，彩色 run 输出 class+变量，同色 run 不重复输出", async () => {
		const html = await renderText(spanText as unknown as string);
		// sup dy = -0.35 × 13 ≈ -4.55，其后复位 +4.55
		expect(html).toContain('dy="-4.55"');
		expect(html).toContain('dy="4.55"');
		// PTBR：bold + blue → 覆盖项
		expect(html).toContain('font-weight="bold"');
		expect(html).toContain('class="f"');
		// "2" 与 " 个页面，指针 " 与段落同样式：无覆盖属性
		expect(html).toContain("<tspan>2</tspan>");
	});

	it("单 run 彩色 + bold：粗体覆盖仍生效", async () => {
		const html = await renderText([{ t: "X", bold: true, color: "teal" }]);
		expect(html).toContain('font-weight="bold"');
		expect(html).toContain('class="f"');
	});
});
