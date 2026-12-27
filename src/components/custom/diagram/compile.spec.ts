import { describe, expect, it } from "vitest";
import { compile } from "./compile";
import type { DiagramSpec } from "./types";
import { checkSpec } from "./validate";

const ok = (spec: DiagramSpec) => () => compile(spec);

describe("P1 定位体系", () => {
	const base = { width: 200, height: 100 } as const;

	it("at: [x, y] 与旧 x/y 语义一致（节点中心）", () => {
		const s = compile({
			...base,
			boxes: [{ id: "a", at: [40, 40], w: 40, h: 20 }],
		});
		expect(s.items[0]).toMatchObject({
			kind: "rect",
			x: 20,
			y: 30,
			w: 40,
			h: 20,
		});
	});

	it("节点间 at 引用与数组顺序无关", () => {
		const s = compile({
			...base,
			boxes: [
				{ id: "b", at: "a.right@30,0", w: 20, h: 20, pivot: "left" },
				{ id: "a", at: [40, 40], w: 40, h: 20 },
			],
		});
		expect(s.items[0]).toMatchObject({ kind: "rect", x: 90, y: 30 }); // a.right=60, +30 → 90
	});

	it("pivot 变体：top / top-left", () => {
		const s = compile({
			...base,
			boxes: [
				{ id: "a", at: [50, 30], w: 40, h: 20, pivot: "top" },
				{ id: "b", at: [100, 30], w: 40, h: 20, pivot: "top-left" },
			],
		});
		expect(s.items[0]).toMatchObject({ x: 30, y: 30 });
		expect(s.items[1]).toMatchObject({ x: 100, y: 30 });
	});

	it("strip id 登记整体包围盒；cell id 不变；strip pivot 默认 top-left", () => {
		const s = compile({
			...base,
			boxes: [
				{
					id: "s1",
					at: [10, 10],
					dir: "h",
					cross: 20,
					cells: [
						{ size: 30, id: "c1" },
						{ size: 30, id: "c2" },
					],
				},
			],
			edges: [{ points: ["s1.bottom", "c2.center"], arrow: "none" }],
		});
		// s1.bottom = (10+60/2? no: w=60,h=20) → (40, 30)
		expect(s.items.at(-1)).toMatchObject({
			kind: "path",
			d: "M 40 30 L 55 20",
		});
	});

	it("文字与圆点的 id 登记为点锚，仅 .center 可引用", () => {
		const s = compile({
			...base,
			texts: [{ at: [10, 10], text: "hi", id: "t1" }],
			dots: [{ at: "t1.center", id: "d1" }],
			edges: [{ points: ["d1.center", [100, 90]], arrow: "none" }],
		});
		expect(s.items.some((i) => i.kind === "circle")).toBe(true);
	});

	it("内置原点 origin：画布中心，可被任何图元相对引用", () => {
		const s = compile({
			...base,
			boxes: [{ id: "a", at: "origin.center@-40,20", w: 40, h: 20 }],
			edges: [{ points: ["origin.center", "a.center"], arrow: "none" }],
		});
		// 200×100 画布中心 (100, 50)；a 中心 = (60, 70)
		expect(s.items[0]).toMatchObject({ kind: "rect", x: 40, y: 60 });
		expect(s.items.at(-1)).toMatchObject({
			kind: "path",
			d: "M 100 50 L 60 70",
		});
	});

	it("origin 是保留名：自定义同名 id 报错", () => {
		expect(
			ok({ ...base, boxes: [{ id: "origin", at: [10, 10], w: 10, h: 10 }] }),
		).toThrow(/内置原点/);
	});

	it("点锚引用其他 side 编译期报错", () => {
		expect(
			ok({
				...base,
				texts: [{ at: [10, 10], text: "hi", id: "t1" }],
				edges: [{ points: [[0, 0], "t1.top"] }],
			}),
		).toThrow(/只允许引用 .center/);
	});

	it("循环引用报错输出完整链路", () => {
		expect(
			ok({
				...base,
				boxes: [
					{ id: "a", at: "c.center", w: 10, h: 10 },
					{ id: "b", at: "a.center", w: 10, h: 10 },
					{ id: "c", at: "b.center", w: 10, h: 10 },
				],
			}),
		).toThrow(/锚点循环引用 .*→.*→.*→/);
	});

	it("id 重复报错", () => {
		expect(
			ok({
				...base,
				boxes: [
					{ id: "a", at: [10, 10], w: 10, h: 10 },
					{ id: "a", at: [30, 30], w: 10, h: 10 },
				],
			}),
		).toThrow(/重复/);
	});

	it("dots grid 首点在 at，第 (i,j) 个点在 at + (i·dx, j·dy)", () => {
		const s = compile({
			...base,
			dots: [{ at: [50, 50], grid: { cols: 2, rows: 2, dx: 10, dy: -10 } }],
		});
		const cs = s.items.filter((i) => i.kind === "circle");
		expect(cs).toHaveLength(4);
		expect(cs[0]).toMatchObject({ cx: 50, cy: 50 });
		expect(cs[1]).toMatchObject({ cx: 60, cy: 50 });
		expect(cs[2]).toMatchObject({ cx: 50, cy: 40 });
		expect(cs[3]).toMatchObject({ cx: 60, cy: 40 });
	});

	it("debug 开关追加网格/包围盒/锚点标注", () => {
		const spec: DiagramSpec = {
			...base,
			boxes: [{ id: "a", at: [40, 40], w: 40, h: 20 }],
		};
		const s0 = compile(spec);
		const s1 = compile({ ...spec, debug: true });
		expect(s1.items.length).toBeGreaterThan(s0.items.length);
	});
});

describe("validate（LEGACY 迁移提示）", () => {
	it("x/y 提示改用 at", () => {
		expect(() =>
			checkSpec({ width: 10, height: 10, boxes: [{ x: 5, y: 5 }] }, "t"),
		).toThrow(/at: \[x, y\]/);
	});

	it("texts 的 color 提示改用 textColor", () => {
		expect(() =>
			checkSpec(
				{
					width: 10,
					height: 10,
					texts: [{ at: [5, 5], text: "a", color: "blue" }],
				},
				"t",
			),
		).toThrow(/textColor/);
		expect(() =>
			checkSpec(
				{
					width: 10,
					height: 10,
					texts: [{ at: [5, 5], text: "a", textColor: "blue" }],
				},
				"t",
			),
		).not.toThrow();
	});

	it("新字段通过白名单", () => {
		expect(() =>
			checkSpec(
				{
					width: 10,
					height: 10,
					debug: true,
					boxes: [{ at: [5, 5], pivot: "top" }],
					dots: [{ at: [1, 1], id: "d" }],
					texts: [{ at: [1, 1], text: "a", id: "t", align: "start" as const }],
				},
				"t",
			),
		).not.toThrow();
	});

	it("Span 数组逐项校验：未知字段与缺失 t 报错", () => {
		expect(() =>
			checkSpec(
				{
					width: 10,
					height: 10,
					texts: [{ at: [1, 1], text: ["a", { t: "b", bold: true }] }],
				},
				"t",
			),
		).not.toThrow();
		expect(() =>
			checkSpec(
				{
					width: 10,
					height: 10,
					texts: [{ at: [1, 1], text: [{ t: "b", unk: 1 }] }],
				},
				"t",
			),
		).toThrow(/unk/);
		expect(() =>
			checkSpec(
				{
					width: 10,
					height: 10,
					texts: [{ at: [1, 1], text: [{ bold: true }] }],
				},
				"t",
			),
		).toThrow(/t\b/);
	});

	it("label 里的 Span 走同一校验（评审建议项）", () => {
		// 盒子 label
		expect(() =>
			checkSpec(
				{
					width: 10,
					height: 10,
					boxes: [{ at: [5, 5], label: ["a", { t: "b", bold: true }] }],
				},
				"t",
			),
		).not.toThrow();
		expect(() =>
			checkSpec(
				{
					width: 10,
					height: 10,
					boxes: [{ at: [5, 5], label: [{ t: "b", colour: "blue" }] }],
				},
				"t",
			),
		).toThrow(/colour/);
		expect(() =>
			checkSpec(
				{
					width: 10,
					height: 10,
					boxes: [{ at: [5, 5], label: [{ bold: true }] }],
				},
				"t",
			),
		).toThrow(/t\b/);
		// 大括号 label
		expect(() =>
			checkSpec(
				{
					width: 10,
					height: 10,
					braces: [{ from: [0, 5], to: [10, 5], label: [{ t: "x", unk: 1 }] }],
				},
				"t",
			),
		).toThrow(/unk/);
		// 单元格 label 与 parts
		expect(() =>
			checkSpec(
				{
					width: 10,
					height: 10,
					boxes: [
						{
							at: [5, 5],
							cross: 10,
							cells: [{ size: 10, label: [{ t: "c", unk: 1 }] }],
						},
					],
				},
				"t",
			),
		).toThrow(/unk/);
		expect(() =>
			checkSpec(
				{
					width: 10,
					height: 10,
					boxes: [
						{ at: [5, 5], cross: 10, cells: [{ size: 10, parts: ["a", 42] }] },
					],
				},
				"t",
			),
		).toThrow(/应为字符串/);
	});
});
