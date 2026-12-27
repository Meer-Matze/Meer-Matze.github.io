import { describe, expect, it } from "vitest";
import {
	braceLabelPos,
	bracePath,
	buildEdge,
	checkPivot,
	dashArray,
	expandDots,
	layoutStrip,
	layoutText,
	placeRect,
	pointsAttr,
	polylinePath,
	rectAnchor,
	resolvePlace,
	splitLabel,
	stripSize,
	type AnchorLookup,
} from "./geometry";

describe("rectAnchor", () => {
	const r = { x: 10, y: 20, w: 80, h: 40 };

	it("五个边的基准点", () => {
		expect(rectAnchor(r, "top")).toEqual([50, 20]);
		expect(rectAnchor(r, "bottom")).toEqual([50, 60]);
		expect(rectAnchor(r, "left")).toEqual([10, 40]);
		expect(rectAnchor(r, "right")).toEqual([90, 40]);
		expect(rectAnchor(r, "center")).toEqual([50, 40]);
	});

	it("单数偏移沿边方向（left/right 改 y）", () => {
		expect(rectAnchor(r, "left", 6)).toEqual([10, 46]);
		expect(rectAnchor(r, "right", -6)).toEqual([90, 34]);
		expect(rectAnchor(r, "top", 6)).toEqual([56, 20]);
		expect(rectAnchor(r, "center", 6)).toEqual([56, 40]);
	});

	it("双数偏移为屏幕坐标 dx,dy", () => {
		expect(rectAnchor(r, "left", -35, 0)).toEqual([-25, 40]);
		expect(rectAnchor(r, "top", 0, -10)).toEqual([50, 10]);
	});
});

describe("resolvePlace", () => {
	const lookup: AnchorLookup = {
		get: (id) => (id === "a" ? { rect: { x: 40, y: 30, w: 40, h: 20 } } : id === "p" ? { pt: [5, 5] } : undefined),
		ids: () => ["a", "p"],
	};
	const at = (s: string) => resolvePlace(s, lookup, "测试");

	it("数组坐标原样返回", () => {
		expect(resolvePlace([1, 2], lookup, "t")).toEqual([1, 2]);
	});

	it("复合锚点：x 取第一部分，y 取第二部分", () => {
		expect(at("a.left;a.bottom")).toEqual([40, 50]);
		expect(at("a.left@-10,0;a.bottom")).toEqual([30, 50]);
		expect(at("40;50")).toEqual([40, 50]);
		expect(at("40;a.bottom")).toEqual([40, 50]);
	});

	it("点锚只允许 .center", () => {
		expect(at("p.center")).toEqual([5, 5]);
		expect(at("p.center@2,3")).toEqual([7, 8]);
		expect(() => at("p.top")).toThrow(/只允许引用 .center/);
	});

	it("未知的 id 报错并列出已定义", () => {
		expect(() => at("zz.top")).toThrow(/未知的 id "zz"/);
		expect(() => at("zz.top")).toThrow(/a, p/);
	});

	it("无效锚点格式报错", () => {
		expect(() => at("a.middle")).toThrow(/无效的锚点/);
		expect(() => at(";a.left")).toThrow(/复合锚点/);
		expect(() => at("a;left;right")).toThrow(/复合锚点/);
	});
});

describe("placeRect / checkPivot", () => {
	it("pivot 决定哪个点落在 at 上", () => {
		expect(placeRect([100, 100], 40, 20, "center")).toEqual({ x: 80, y: 90, w: 40, h: 20 });
		expect(placeRect([100, 100], 40, 20, "top-left")).toEqual({ x: 100, y: 100, w: 40, h: 20 });
		expect(placeRect([100, 100], 40, 20, "top")).toEqual({ x: 80, y: 100, w: 40, h: 20 });
		expect(placeRect([100, 100], 40, 20, "bottom")).toEqual({ x: 80, y: 80, w: 40, h: 20 });
		expect(placeRect([100, 100], 40, 20, "left")).toEqual({ x: 100, y: 90, w: 40, h: 20 });
		expect(placeRect([100, 100], 40, 20, "right")).toEqual({ x: 60, y: 90, w: 40, h: 20 });
	});

	it("pivot 值运行时校验", () => {
		expect(() => checkPivot("middle" as never, "x")).toThrow(/无效的 pivot/);
		checkPivot("top-left", "x");
	});
});

describe("strip 布局", () => {
	it("stripSize：横排/竖排", () => {
		const cells = [{ size: 30 }, { size: 40 }];
		expect(stripSize({ dir: "h", cross: 20, cells })).toEqual({ w: 70, h: 20 });
		expect(stripSize({ dir: "v", cross: 15, cells })).toEqual({ w: 15, h: 70 });
		expect(stripSize({ dir: "h", cross: 20, gap: 5, cells })).toEqual({ w: 75, h: 20 });
	});

	it("layoutStrip 从显式原点排布", () => {
		const strip = {
			at: [0, 0] as [number, number],
			dir: "h" as const,
			cross: 20,
			cells: [{ size: 30, id: "c1" }, { size: 30, id: "c2", divide: 2, parts: ["a", "b"] }],
		};
		const layouts = layoutStrip(strip, 10, 10);
		expect(layouts[0].rect).toEqual({ x: 10, y: 10, w: 30, h: 20 });
		expect(layouts[1].rect).toEqual({ x: 40, y: 10, w: 30, h: 20 });
		expect(layouts[1].dividers).toEqual([[[55, 10], [55, 30]]]);
		expect(layouts[1].labels).toEqual([{ cx: 47.5, cy: 20, text: "a" }, { cx: 62.5, cy: 20, text: "b" }]);
	});
});

describe("文字", () => {
	it("splitLabel 支持 \\n 与 <br>，保留空行占位", () => {
		expect(splitLabel("a\nb")).toEqual(["a", "b"]);
		expect(splitLabel("a<br>b")).toEqual(["a", "b"]);
		expect(splitLabel("a\n\nb")).toEqual(["a", "", "b"]);
		expect(splitLabel(undefined)).toEqual([]);
	});

	it("layoutText 以 y 为块中心；dyEm 整体下移", () => {
		expect(layoutText("a", 100, 20)).toEqual([{ text: "a", y: 100 }]);
		expect(layoutText("a\nb", 100, 20)).toEqual([{ text: "a", y: 88 }, { text: "b", y: 112 }]);
		expect(layoutText("a", 100, 20, 0.35)).toEqual([{ text: "a", y: 107 }]);
		expect(layoutText("a\n\nb", 100, 20).length).toBe(2);
	});
});

describe("edge 几何", () => {
	it("polylinePath / pointsAttr 的 3 位小数格式化", () => {
		expect(polylinePath([[1, 2], [3.0000001, 4]])).toBe("M 1 2 L 3 4");
		expect(pointsAttr([[1.23456, 2]])).toBe("1.235,2");
	});

	it("arrow none/end/both", () => {
		const pts: [number, number][] = [[0, 0], [100, 0]];
		expect(buildEdge(pts, "none", 2).heads).toEqual([]);
		expect(buildEdge(pts, "none", 2).strokes).toEqual([pts]);
		const end = buildEdge(pts, "end", 2);
		expect(end.heads.length).toBe(1);
		// 描边在箭头底边处结束（ARROW_LENGTH=3 × sw=2 = 6）
		expect(end.strokes[0][1][0]).toBe(94);
		const both = buildEdge(pts, "both", 2);
		expect(both.heads.length).toBe(2);
		// 单线段两端箭头各吃一半：6 与 94 处截断
		expect(both.strokes[0][0][0]).toBe(6);
		expect(both.strokes[0][1][0]).toBe(94);
	});

	it("arrow each：每段独立箭头", () => {
		const each = buildEdge([[0, 0], [10, 0], [20, 0]], "each", 2);
		expect(each.heads.length).toBe(2);
		expect(each.strokes.length).toBe(2);
	});

	it("零长线段不生成箭头", () => {
		const r = buildEdge([[5, 5], [5, 5]], "end", 2);
		expect(r.heads).toEqual([]);
	});
});

describe("brace 几何", () => {
	it("水平大括号向下突起，文字在下方居中", () => {
		const line = { from: [0, 100] as [number, number], to: [100, 100] as [number, number], side: "auto" as const };
		const d = bracePath(line);
		expect(d.startsWith("M 0 100 L 0 1")).toBe(true); // sign=1（bottom），outer=clamp(12,3,14)=12
		const pos = braceLabelPos(line);
		expect(pos.anchor).toBe("middle");
		expect(pos.dyEm).toBe(0);
		expect(pos.y).toBeGreaterThan(100);
	});

	it("竖直大括号 side=left 向左，文字 anchor=end 且下移 TEXT_CENTER_EM", () => {
		const line = { from: [50, 0] as [number, number], to: [50, 100] as [number, number], side: "left" as const };
		const pos = braceLabelPos(line);
		expect(pos.anchor).toBe("end");
		expect(pos.x).toBeLessThan(50);
		expect(pos.dyEm).toBe(0.35);
	});
});

describe("dashArray / expandDots", () => {
	it("dash：单数等长，[a,b] 线段/间隔", () => {
		expect(dashArray(4)).toBe("4 4");
		expect(dashArray([3, 5])).toBe("3 5");
		expect(dashArray(0)).toBeUndefined();
		expect(dashArray([3, 0])).toBeUndefined();
	});

	it("expandDots：首点在 (x,y)，grid 按 dx/dy 展开", () => {
		expect(expandDots({ at: [5, 6] }, 5, 6)).toEqual([[5, 6]]);
		expect(expandDots({ at: [1, 2], grid: { cols: 2, rows: 2, dx: 10, dy: -10 } }, 1, 2)).toEqual([
			[1, 2],
			[11, 2],
			[1, -8],
			[11, -8],
		]);
	});
});
