import { describe, expect, it } from "vitest";
import { compile } from "./compile";
import type { DiagramSpec } from "./types";
import { checkSpec } from "./validate";

const base = { width: 200, height: 100 } as const;

describe("compile 基础", () => {
	it("节点以 x/y 为中心；label 居中", () => {
		const s = compile({
			...base,
			boxes: [{ id: "a", x: 40, y: 40, w: 40, h: 20, label: "a" }],
		});
		expect(s.items[0]).toMatchObject({
			kind: "rect",
			x: 20,
			y: 30,
			w: 40,
			h: 20,
		});
		const text = s.items.find((i) => i.kind === "text") as {
			x: number;
			lines: { y: number }[];
		};
		expect(text.x).toBe(40);
	});

	it("strip 以 x/y 为左上角", () => {
		const s = compile({
			...base,
			boxes: [
				{
					dir: "h",
					x: 10,
					y: 10,
					cross: 20,
					cells: [
						{ size: 30, id: "c1" },
						{ size: 30, id: "c2" },
					],
				},
			],
			edges: [{ points: ["c1.top", "c2.bottom"], arrow: "none" }],
		});
		expect(s.items.at(-1)).toMatchObject({
			kind: "path",
			d: "M 25 10 L 55 30",
		});
	});

	it("锚点解析错误带位置信息", () => {
		expect(() =>
			compile({
				...base,
				boxes: [{ id: "a", x: 10, y: 10 }],
				edges: [{ points: [[0, 0], "zz.top"] }],
			}),
		).toThrow(/未知的节点 id "zz"/);
		expect(() =>
			compile({
				...base,
				boxes: [
					{ id: "a", x: 10, y: 10 },
					{ id: "a", x: 30, y: 30 },
				],
			}),
		).toThrow(/重复/);
	});

	it("debug 开关追加网格/包围盒/id 标注", () => {
		const spec: DiagramSpec = {
			...base,
			boxes: [{ id: "a", x: 40, y: 40, w: 40, h: 20 }],
		};
		const s0 = compile(spec);
		const s1 = compile({ ...spec, debug: true });
		expect(s1.items.length).toBeGreaterThan(s0.items.length);
		// debug 项在末尾（画在正常图元之上）
		expect(s1.items.at(-1)).toMatchObject({ kind: "text" });
	});
});

describe("validate（LEGACY 迁移提示）", () => {
	it("旧字段 x1/y1 提示 points/from-to", () => {
		expect(() =>
			checkSpec(
				{
					width: 10,
					height: 10,
					edges: [
						{
							points: [
								[0, 0],
								[1, 1],
							],
							x1: 1,
						},
					],
				},
				"t",
			),
		).toThrow(/edges 用 points/);
	});

	it("新字段 debug 通过白名单", () => {
		expect(() =>
			checkSpec({ width: 10, height: 10, debug: true }, "t"),
		).not.toThrow();
	});

	it("拼错字段给最接近的候选", () => {
		expect(() => checkSpec({ width: 10, height: 10, boxs: [] }, "t")).toThrow(
			/"boxes"/,
		);
	});
});
