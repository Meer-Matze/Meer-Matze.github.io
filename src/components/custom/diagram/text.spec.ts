import { describe, expect, it } from "vitest";
import type { ResolvedText } from "./style";
import {
	checkAlign,
	isPlainLine,
	layoutSpans,
	runOverride,
	SUB_DY_EM,
	SUP_DY_EM,
} from "./text";
import type { SceneRun } from "./types";

const base: ResolvedText = {
	fontSize: 20,
	font: "mono",
	bold: false,
	italic: false,
	fill: { light: "#000", dark: "#fff" },
};

describe("layoutSpans：与旧 layoutText 的等价性", () => {
	it("纯字符串单行：runs 结构、行 y 一致", () => {
		expect(layoutSpans("a", base, 100)).toEqual([
			{
				runs: [
					{
						text: "a",
						font: "mono",
						fill: base.fill,
						fontSize: 20,
						bold: false,
						italic: false,
					},
				],
				y: 100,
			},
		]);
	});

	it("多行行距 round(fontSize × 1.2)，空行占位参与居中但不输出；dyEm 下移一致", () => {
		const ls = layoutSpans("a\n\nb", base, 100);
		expect(ls).toHaveLength(2);
		expect(ls[0].y).toBe(76); // 3 行（含空行）整体居中：100 − 2·24/2
		expect(ls[1].y).toBe(124);
		const ls2 = layoutSpans("a", base, 100, 0.35);
		expect(ls2[0].y).toBe(107);
	});

	it("\\n 与 <br> 都换行（字符串与 span.t 内）；数组是行内序列", () => {
		expect(layoutSpans("a<br>b", base, 100)).toHaveLength(2);
		expect(layoutSpans([{ t: "a\nb" }], base, 100)).toHaveLength(2);
		// 数组元素之间是行内拼接：'a' 与 'b' 同行，<br> 之后换行
		const ls = layoutSpans(["a", { t: "b<br>c" }], base, 100);
		expect(ls).toHaveLength(2);
		expect(ls[0].runs[0].text).toBe("ab");
		expect(ls[1].runs[0].text).toBe("c");
	});
});

describe("layoutSpans：run 合并与样式", () => {
	it("相邻同样式 run 合并", () => {
		const ls = layoutSpans(["a", "b", { t: "c" }], base, 100);
		expect(ls[0].runs).toHaveLength(1);
		expect(ls[0].runs[0].text).toBe("abc");
	});

	it("样式不同的 run 不合并，且属性正确", () => {
		const ls = layoutSpans(["x", { t: "b", bold: true }, "y"], base, 100);
		expect(ls[0].runs).toHaveLength(3);
		expect(ls[0].runs[1]).toMatchObject({ text: "b", bold: true });
		expect(ls[0].runs[2]).toMatchObject({ text: "y", bold: false });
		expect(ls[0].runs[2].dy).toBeUndefined();
	});

	it("span 的 font/fontSize/color 覆盖段落值", () => {
		const ls = layoutSpans(
			[{ t: "m", font: "serif", fontSize: 14, color: "blue" }],
			base,
			100,
		);
		expect(ls[0].runs[0]).toMatchObject({ fontSize: 14 });
		expect(ls[0].runs[0].font).toContain("Times New Roman"); // fontOf('serif') 解析后的字体列表
		expect(ls[0].runs[0].fill.light).toContain("250"); // blue → 色相 250 的 oklch
	});
});

describe("layoutSpans：sub/sup 与 dy 累积复位", () => {
	it("上标：字号缩放 + dy 增量；之后的 run 显式复位 dy", () => {
		const ls = layoutSpans(["2", { t: "k", sup: true }, "+10"], base, 100);
		const [a, sup, c] = ls[0].runs;
		expect(a.dy).toBeUndefined();
		expect(sup).toMatchObject({ fontSize: 15, dy: SUP_DY_EM * 20 });
		// 关键回归：tspan dy 是累积语义，sup 之后的 run 必须显式反向复位
		expect(c.dy).toBe(-SUP_DY_EM * 20);
	});

	it("下标同理", () => {
		const ls = layoutSpans(["T", { t: "i", sub: true }, "j"], base, 100);
		const [, sub, c] = ls[0].runs;
		expect(sub.dy).toBe(SUB_DY_EM * 20);
		expect(c.dy).toBe(-SUB_DY_EM * 20);
	});

	it("两个相邻 sup 之间不产生重复 dy", () => {
		const ls = layoutSpans(
			[
				{ t: "a", sup: true },
				{ t: "b", sup: true },
			],
			base,
			100,
		);
		expect(ls[0].runs).toHaveLength(1); // 同样式合并
	});

	it("sup 后跟不同字号的 run：dy 复位与 fontSize 各自独立", () => {
		const ls = layoutSpans(
			[
				{ t: "x", sup: true },
				{ t: "y", fontSize: 30 },
			],
			base,
			100,
		);
		const [sup, big] = ls[0].runs;
		expect(sup.dy).toBe(SUP_DY_EM * 20);
		expect(big.dy).toBe(-SUP_DY_EM * 20);
		expect(big.fontSize).toBe(30);
	});
});

describe("checkAlign", () => {
	it("合法值通过，非法值报错", () => {
		checkAlign("start", "x");
		checkAlign("middle", "x");
		checkAlign("end", "x");
		expect(() => checkAlign("center" as never, "x")).toThrow(/无效的 align/);
	});
});

describe("渲染层判定（isPlainLine / runOverride，P2 评审修复）", () => {
	const para = {
		font: "mono",
		fontSize: 13,
		bold: false,
		italic: false,
		fill: { light: "#000", dark: "#fff" },
	};
	const run = (over: Partial<SceneRun> = {}): SceneRun => ({
		text: "x",
		font: "mono",
		fill: { light: "#000", dark: "#fff" },
		fontSize: 13,
		bold: false,
		italic: false,
		...over,
	});

	it("单 run 同样式行是纯文本", () => {
		expect(isPlainLine({ runs: [run()], y: 0 }, para)).toBe(true);
	});

	it("单 run 彩色行不是纯文本（颜色丢失回归）", () => {
		const colored = run({
			fill: { light: "oklch(0.6 0.15 250)", dark: "oklch(0.6 0.15 250)" },
		});
		expect(isPlainLine({ runs: [colored], y: 0 }, para)).toBe(false);
		// runOverride 给出 fill 覆盖 → 渲染层输出 class="f" + 变量
		expect(runOverride(colored, para).fill).toEqual(colored.fill);
	});

	it("同色 run 的 fill 覆盖为 undefined（继承段落）", () => {
		expect(runOverride(run(), para).fill).toBeUndefined();
	});

	it("dy / 字号 / 粗斜体的覆盖项", () => {
		const o = runOverride(
			run({ dy: -4.55, fontSize: 9.75, bold: true, italic: true }),
			para,
		);
		expect(o).toEqual({
			dy: -4.55,
			fontSize: 9.75,
			font: undefined,
			fontWeight: "bold",
			fontStyle: "italic",
			fill: undefined,
		});
	});

	it("暗色侧颜色不同也判定为非纯文本", () => {
		const darkOnly = run({ fill: { light: "#000", dark: "#ff0000" } });
		expect(isPlainLine({ runs: [darkOnly], y: 0 }, para)).toBe(false);
		expect(runOverride(darkOnly, para).fill).toEqual(darkOnly.fill);
	});
});
