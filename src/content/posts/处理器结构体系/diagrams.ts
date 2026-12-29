// diagrams.ts —— 处理器篇的 Diagram spec：复杂图移出 MDX，获得编辑器补全与 tsc 类型检查
//   （content loader 只匹配 md/mdx，.ts 不会被误收录；文章 slug: csapp4，挪进目录不影响 URL）
//   `satisfies DiagramSpec` 校验字段名；tsc 直接检查本文件——改字段名时这里会跟着报错。
import { ellipse, trapezoid } from "@/components/custom/diagram/shapes";
import type {
	BoxPreset,
	DiagramSpec,
	EdgeSpec,
	Paint,
	Place,
} from "@/components/custom/diagram/types";

/** 边 points 的宽松入参：锚点字符串、[x,y] 或 JS 推断出的 number[]（运行时由 compile 校验） */
type LoosePoints = ReadonlyArray<Place | number[]>;

export const D = { font: "serif", fontSize: 16 };
export const P: Record<string, BoxPreset> = {
	unit: { w: 128, h: 56, rx: 4, stroke: "teal", fontSize: 16 },
	ctrl: { w: 128, h: 52, rx: 5, stroke: "cyan", fontSize: 15 },
	pipe: { w: 34, h: 108, rx: 3, stroke: "lime", fontSize: 17 },
	mem: { w: 130, h: 84, rx: 4, stroke: "violet", fontSize: 16 },
	state: { w: 116, h: 56, rx: 4, stroke: "blue", fontSize: 16 },
};
export const stages: string[] = [
	"取指\nF",
	"译码\nD",
	"执行\nE",
	"访存\nM",
	"写回\nW",
];
export const pipeStageBoxes = (x = 205, y = 210): DiagramSpec["boxes"] =>
	stages.map((label, i) => ({
		id: `stage${i}`,
		at: [x + i * 195, y],
		w: 102,
		h: 130,
		label,
		stroke: "teal",
		fill: "oklch(0.65 0.12 190 / .10)",
		fontSize: 19,
	}));
export const pipeRegs = (x = 102, y = 210): DiagramSpec["boxes"] =>
	["F", "D", "E", "M", "W"].map((label, i) => ({
		id: `preg${label}`,
		kind: "pipe",
		at: [x + i * 195, y],
		label,
	}));
export const gridCells = (
	rows: string[][],
	width: number,
	height: number,
	x0 = 220,
	y0 = 90,
	dx = 88,
	dy = 58,
): DiagramSpec["boxes"] => {
	const out: NonNullable<DiagramSpec["boxes"]>[number][] = [];
	let prev: { id: string; r: number; c: number } | undefined;
	rows.forEach((row, r) => {
		row.forEach((label: string, c: number) => {
			if (!label) return;
			const id = `cell${r}_${c}`;
			const at = prev
				? `${prev.id}.center@${(c - prev.c) * dx},${(r - prev.r) * dy}`
				: `origin.center@${x0 + c * dx - width / 2},${y0 + r * dy - height / 2}`;
			prev = { id, r, c };
			out.push({
				id,
				at,
				w: dx - 8,
				h: 42,
				rx: 3,
				label: label.replace(/^bubble/, "").trim(),
				stroke: label.startsWith("bubble")
					? ("rose" as const)
					: ("teal" as const),
				fill: label.startsWith("bubble")
					? "oklch(0.65 0.18 20 / .12)"
					: "oklch(0.65 0.12 190 / .10)",
				fontSize: 15,
			});
		});
	});
	return out;
};

export const bus = (
	points: LoosePoints,
	e: Partial<EdgeSpec> = {},
): EdgeSpec => ({
	points: points as Place[],
	strokeWidth: 3.5,
	color: "teal",
	...e,
});
export const sig = (
	points: LoosePoints,
	e: Partial<EdgeSpec> = {},
): EdgeSpec => ({
	points: points as Place[],
	strokeWidth: 2,
	color: "amber",
	...e,
});
export const ctl = (points: LoosePoints): EdgeSpec => ({
	points: points as Place[],
	strokeWidth: 2,
	dash: [2.5, 3.5],
	color: "indigo",
});

export const pipeRegData: {
	id: string;
	y: number;
	sizes: number[];
	labels: (string | number)[][];
}[] = [
	{
		id: "W",
		y: 126.5,
		sizes: [43, 43, 44, 132, 87, 88, 43, 44, 44, 88],
		labels: [
			["W"],
			["stat", 1],
			["icode", 1],
			[""],
			["valE", 1],
			["valM", 1],
			[""],
			["dstE", 1],
			["dstM", 1],
			[""],
		],
	},
	{
		id: "M",
		y: 322,
		sizes: [43, 43, 43, 44, 44, 44, 88, 88, 43, 44, 44, 88],
		labels: [
			["M"],
			["stat", 1],
			["icode", 1],
			[""],
			["Cnd", 1],
			[""],
			["valE", 1],
			["valA", 1],
			[""],
			["dstE", 1],
			["dstM", 1],
			[""],
		],
	},
	{
		id: "E",
		y: 522,
		sizes: [42, 44, 44, 44, 43, 88, 88, 88, 43, 44, 44, 44],
		labels: [
			["E"],
			["stat", 1],
			["icode", 1],
			["ifun", 1],
			[""],
			["valC", 1],
			["valA", 1],
			["valB", 1],
			["dstE", 1],
			["dstM", 1],
			["srcA", 1],
			["srcB", 1],
		],
	},
	{
		id: "D",
		y: 694.5,
		sizes: [44, 43, 44, 44, 43, 44, 88, 22, 88, 196],
		labels: [
			["D"],
			["stat", 1],
			["icode", 1],
			["ifun", 1],
			["rA", 1],
			["rB", 1],
			["valC", 1],
			[""],
			["valP", 1],
			[""],
		],
	},
	{
		id: "F",
		y: 899.5,
		sizes: [40, 115, 88, 413],
		labels: [["F", 0, 15], [""], ["predPC", 1, 16], [""]],
	},
];

// ───────── SEQ 硬件结构（970×1020） ─────────
export const seqFig: DiagramSpec = {
	width: 970,
	height: 1020,
	defaults: { font: "serif", fontSize: 20 },
	presets: {
		hw: {
			rx: 0,
			fill: { light: "oklch(0.93 0.045 225)", dark: "oklch(0.30 0.06 240)" },
			stroke: { light: "oklch(0.33 0.10 262)", dark: "oklch(0.72 0.10 250)" },
			strokeWidth: 2.5,
		}, // 硬件单元（蓝）
		ctl: {
			rx: 9,
			fill: { light: "oklch(0.90 0.005 250)", dark: "oklch(0.32 0.005 250)" },
			stroke: "wb",
			strokeWidth: 2.2,
		}, // 控制逻辑（灰）
		blk: { rx: 8, stroke: "wb", strokeWidth: 2 }, // 普通方框
		net: {
			shape: ellipse(),
			w: 52,
			h: 40,
			font: "mono",
			fontSize: 19,
			stroke: "wb",
			strokeWidth: 2.3,
		}, // 信号（椭圆）
		reg: {
			rx: 7,
			w: 51,
			h: 30,
			font: "mono",
			fontSize: 16,
			stroke: "wb",
			strokeWidth: 1.8,
		}, // 寄存器标识方框
	},
	boxes: [
		// ── 新 PC 选择 ──
		{
			id: "pcsel",
			at: "origin.center@-97,-407.5",
			w: 481,
			h: 40,
			kind: "ctl",
			label: "新 PC",
		},
		{
			id: "newpc",
			at: "pcsel.center@30,-59",
			w: 74,
			h: 37,
			kind: "net",
			font: "serif",
			label: "新PC",
		},
		// ── 状态 ──
		{
			id: "statSig",
			at: "origin.center@-295,-354.5",
			w: 52,
			h: 34,
			kind: "net",
			label: "Stat",
		},
		{
			id: "stat",
			at: "statSig.center@-2,56.5",
			w: 62,
			h: 42,
			kind: "ctl",
			font: "mono",
			fontSize: 17,
			bold: true,
			label: "stat",
		},
		// ── 访存 ──
		{
			id: "memctl",
			at: "origin.center@-115,-199",
			w: 72,
			h: 51,
			kind: "blk",
			label: "内存\n控制",
		},
		{
			id: "dmem",
			at: "memctl.center@141,1",
			w: 108,
			h: 70,
			kind: "hw",
			label: "数据\n内存",
		},
		{ id: "valM", at: "dmem.center@14,-79", kind: "net", label: "valM" },
		{
			id: "addr",
			at: "dmem.center@-34,71",
			w: 56,
			h: 39,
			kind: "blk",
			label: "地址",
		},
		{
			id: "data",
			at: "dmem.center@33,71",
			w: 57,
			h: 39,
			kind: "blk",
			label: "数据",
		},
		// ── 执行 ──
		{ id: "Cnd", at: "origin.center@-165,-51", kind: "net", label: "Cnd" },
		{ id: "valE", at: "Cnd.center@113,0", kind: "net", label: "valE" },
		{
			id: "cc",
			at: "Cnd.center@1,62",
			w: 57,
			h: 41,
			kind: "hw",
			label: "CC",
		},
		{
			id: "alu",
			at: "valE.center@3,57",
			w: 132,
			h: 47,
			kind: "hw",
			shape: trapezoid(28, "top"),
		},
		{
			id: "alufun",
			at: "alu.center@179,-5",
			w: 67,
			h: 53,
			kind: "blk",
			label: "ALU\nfun.",
		},
		{
			id: "aluA",
			at: "alu.center@-48,60",
			w: 67,
			h: 46,
			kind: "blk",
			label: "ALU\nA",
		},
		{
			id: "aluB",
			at: "alu.center@46,60",
			w: 67,
			h: 46,
			kind: "blk",
			label: "ALU\nB",
		},
		// ── 译码 / 写回 ──
		...(["valA", "valB", "dstE", "dstM", "srcA", "srcB"] as const).map(
			(id, i) => ({
				id,
				at:
					i === 0
						? "origin.center@79,156"
						: `${["valA", "valB", "dstE", "dstM", "srcA", "srcB"][i - 1]}.center@52,0`,
				kind: "net" as const,
				label: id,
			}),
		),
		...(["dstE_box", "dstM_box", "srcA_box", "srcB_box"] as const).map(
			(id, i) => ({
				id,
				at:
					i === 0
						? "origin.center@183,207"
						: `${["dstE_box", "dstM_box", "srcA_box", "srcB_box"][i - 1]}.center@52,0`,
				kind: "reg" as const,
				label: id.replace("_box", ""),
			}),
		),
		{ id: "rf", at: "origin.center@112,266", w: 109, h: 68, kind: "hw" },
		// ── 取指 ──
		...(["icode", "ifun", "rA", "rB", "valC"] as const).map((id, i) => ({
			id,
			at:
				i === 0
					? "origin.center@-252,331"
					: `${["icode", "ifun", "rA", "rB", "valC"][i - 1]}.center@55,0`,
			kind: "net" as const,
			fontSize: 15,
			label: id,
		})),
		{
			id: "valP",
			at: "valC.center@77,0",
			kind: "net",
			fontSize: 15,
			label: "valP",
		},
		{
			id: "imem",
			at: "origin.center@-142,394",
			w: 245,
			h: 50,
			kind: "hw",
			label: "指令内存",
		},
		{
			id: "pcinc",
			at: "imem.center@187,0",
			w: 100,
			h: 50,
			kind: "hw",
			label: "PC\n增加",
		},
		{
			id: "pc",
			at: "imem.center@4,70",
			w: 83,
			h: 32,
			kind: "blk",
			rx: 0,
			label: "PC",
		},
	],
	edges: [
		// ───── 新 PC 回路 ─────
		bus(["pcsel.top@30", "newpc.bottom"]),
		bus([
			"newpc.top",
			"newpc.top@0,-13.5",
			"origin.center@404.5,-498.5",
			"origin.center@404.5,500.5",
			"pc.bottom@0,20.5",
			"pc.bottom",
		]),

		// ───── 送入新 PC 选择器 ─────
		bus([
			"valC.top",
			"valC.top@1,-176.5",
			"pcsel.bottom@-130;valC.top@1,-176.5",
			"pcsel.bottom@-130",
		]), // valC
		bus(["valM.top@-0.5", "pcsel.bottom@136.5"]), // valM
		bus([
			"origin.center@43.5,-49.5",
			"pcsel.bottom@225.5;origin.center@43.5,-49.5",
			"pcsel.bottom@225.5",
		]), // valP
		sig(["icode.top", "pcsel.bottom@-155"]), // icode
		ctl(["Cnd.top@1", "pcsel.bottom@-67"]), // Cnd

		// ───── 状态 ─────
		sig(["stat.top@1", "statSig.bottom@-1"]),
		sig(["icode.center;stat.bottom@1,37", "stat.bottom@1,37", "stat.bottom@1"]), // icode → stat
		ctl([
			"dmem.top@-38",
			"dmem.top@-38,-18",
			"stat.bottom@17,26",
			"stat.bottom@17",
		]), // dmem_error
		ctl(["imem.left@5", "stat.bottom@-15;imem.left@5", "stat.bottom@-15"]), // imem_error / instr_valid

		// ───── 访存 ─────
		bus(["dmem.top@13.5", "valM.bottom@-0.5"]),
		ctl(["memctl.right@-11", "dmem.left@-12"]), // 读
		ctl(["memctl.right@13", "dmem.left@12"]), // 写
		bus(["addr.top@10", "dmem.bottom@-24"]),
		bus(["data.top@-12", "dmem.bottom@21"]),
		bus([
			"valE.top",
			"valE.top@0,-6.5",
			"rf.right@210,15.5;valE.top@0,-6.5",
			"rf.right@210,15.5",
			"rf.right@15.5",
		]), // valE → 寄存器文件 E
		bus(["addr.bottom@-6.5;valE.top@0,-6.5", "addr.bottom@-6.5"]), // valE → 地址
		bus(["valA.top@-0.5", "data.bottom@19.5"]), // valA → 数据
		bus([
			"origin.center@78.5,-88.5",
			"addr.bottom@16;origin.center@78.5,-88.5",
			"addr.bottom@16",
		]), // valA → 地址
		bus(["valP.top@-1.5", "data.bottom@-15.5"]), // valP → 数据
		bus([
			"valM.top@-0.5,-28",
			"rf.right@225,-20;valM.top@-0.5,-28",
			"rf.right@225,-20",
			"rf.right@-20",
		]), // valM → 寄存器文件 M

		// ───── 执行 ─────
		sig(["alu.top@-2", "valE.bottom@1"]), // ALU → valE
		ctl(["cc.top", "Cnd.bottom@1"]), // CC → Cnd
		sig(["alu.center@-55,2", "cc.right@-3"]), // ALU → CC
		sig(["alufun.left", "alu.center@52,-5"]), // ALU fun → ALU
		bus(["aluA.top@-1", "alu.bottom@-49"], { arrow: "none" }),
		bus(["aluB.top@1", "alu.bottom@47"], { arrow: "none" }),
		bus(["aluA.bottom@-10.5;valC.top@1,-176.5", "aluA.bottom@-10.5"]), // valC → ALU A
		bus([
			"valA.top@-0.5,-17",
			"aluA.bottom@22;valA.top@-0.5,-17",
			"aluA.bottom@22",
		]), // valA → ALU A
		bus([
			"valB.top@-1.5",
			"valB.top@-1.5,-29",
			"aluB.bottom@-0.5;valB.top@-1.5,-29",
			"aluB.bottom@-0.5",
		]), // valB → ALU B
		ctl([
			"Cnd.top@1,-25",
			"Cnd.top@-42,-25",
			"Cnd.top@-42,-25;dstE_box.left",
			"dstE_box.left",
		]), // Cnd → dstE

		// ───── 译码 / 写回 ─────
		bus(["rf.top@-31", "valA.bottom@2"]),
		bus(["rf.top@20", "valB.bottom@1"]),
		...["dstE", "dstM", "srcA", "srcB"].map((id) =>
			sig([`${id}_box.top`, `${id}.bottom`]),
		),

		// ───── 取指 ─────
		...["icode", "ifun", "rA", "rB"].map((id) =>
			sig([`${id}.bottom@0,18`, `${id}.bottom`]),
		),
		bus(["valC.bottom@0,18", "valC.bottom"]),
		bus(["pcinc.top@-0.5", "valP.bottom@-0.5"]),
		bus(["pc.top", "imem.bottom@4"]),
		bus([
			"imem.bottom@4,20.5",
			"pcinc.bottom@7;imem.bottom@4,20.5",
			"pcinc.bottom@7",
		]),
	],
	dots: [
		// 分叉点
		...[
			"valM.top@-0.5,-28",
			"addr.bottom@-6.5;valE.top@0,-6.5",
			"origin.center@78.5,-88.5",
			"valA.top@-0.5,-17",
			"aluA.bottom@-10.5;valC.top@1,-176.5",
			"origin.center@43.5,-49.5",
			"imem.bottom@4,20.5",
		].map((at) => ({
			at,
			r: 3.5,
			color: "teal",
		})),
		{ at: "icode.center;stat.bottom@1,37", r: 3, color: "amber" },
		{ at: "Cnd.top@1,-25", r: 3, color: "indigo" },
	],
	texts: [
		// 阶段名
		{ at: "origin.center@-426,-174", text: "访存" },
		{ at: "origin.center@-426,9", text: "执行" },
		{ at: "origin.center@-426,247", text: "译码" },
		{ at: "origin.center@-426,388", text: "取指" },
		{ at: "origin.center@-395,-358", text: "程序计数器" },
		{ at: "origin.center@-408,-331", text: "(PC)更新" },
		// 信号与端口名
		{
			at: "origin.center@-81,-267",
			text: "dmem_error",
			font: "mono",
			fontSize: 19,
		},
		{
			at: "origin.center@-384,319",
			text: "instr_valid",
			font: "mono",
			fontSize: 19,
		},
		{
			at: "origin.center@-379,351",
			text: "imem_error",
			font: "mono",
			fontSize: 19,
		},
		{ at: "origin.center@-59,-224", text: "读" },
		{ at: "origin.center@-61,-174", text: "写" },
		{ at: "origin.center@87,-245", text: "数据出口" },
		{ at: "origin.center@273,303", text: "写回" },
		{ at: "alu.center@0,5", text: "ALU" },
		// 寄存器文件
		{ at: "rf.center@0,9", text: "寄存器\n文件" },
		{ at: "rf.center@-23,-24", text: "A" },
		{ at: "rf.center@21,-24", text: "B" },
		{ at: "rf.center@45,-21", text: "M" },
		{ at: "rf.center@45,14", text: "E" },
	],
};

// ───────── PIPE 五级流水线（765×960） ─────────
export const pipeFig: DiagramSpec = {
	width: 765,
	height: 960,
	defaults: { font: "sans", fontSize: 13 },
	presets: {
		pipeReg: {
			rx: 0,
			fill: { light: "oklch(0.72 0.11 240)", dark: "oklch(0.42 0.14 250)" },
			stroke: "wb",
			strokeWidth: 1.5,
			font: "sans",
			fontSize: 15,
		},
		pipePart: {
			rx: 0,
			stroke: "wb",
			strokeWidth: 2,
			font: "sans",
			fontSize: 13,
			textColor: "wb",
		},
		hw: {
			rx: 0,
			fill: { light: "oklch(0.93 0.045 225)", dark: "oklch(0.30 0.06 240)" },
			stroke: { light: "oklch(0.33 0.10 262)", dark: "oklch(0.72 0.10 250)" },
			strokeWidth: 2.5,
		}, // 硬件单元（蓝）
		ctl: {
			rx: 9,
			fill: { light: "oklch(0.90 0.005 250)", dark: "oklch(0.32 0.005 250)" },
			stroke: "wb",
			strokeWidth: 2.2,
		}, // 控制逻辑（灰）
		blk: { rx: 8, stroke: "wb", strokeWidth: 2 }, // 普通方框
		net: {
			shape: ellipse(),
			w: 52,
			h: 40,
			font: "mono",
			fontSize: 19,
			stroke: "wb",
			strokeWidth: 2.3,
		}, // 信号（椭圆）
		reg: {
			rx: 7,
			w: 51,
			h: 30,
			font: "mono",
			fontSize: 16,
			stroke: "wb",
			strokeWidth: 1.8,
		}, // 寄存器标识方框
	},
	boxes: [
		...pipeRegData.map(({ id, y, sizes, labels }) => ({
			at: `origin.center@-349.5,${y - 480}`,
			dir: "h",
			cross: 30,
			kind: "pipeReg",
			cells: sizes.map((size, index) => ({
				id: `${id}c${index}`,
				size,
				label: labels[index][0],
				fill: labels[index][1]
					? undefined
					: ({
							light: "oklch(0.72 0.11 240)",
							dark: "oklch(0.42 0.14 250)",
						} as const),
				textColor: (labels[index][1] ? "wb" : "#fff") as Paint,
				fontSize: (labels[index][2] as number | undefined) ?? 15,
			})),
		})),
		{
			id: "Stat",
			at: "origin.center@-284.5,-450",
			w: 40,
			h: 27,
			kind: "net",
			label: "Stat",
			fontSize: 12,
		},
		{
			id: "StatW",
			at: "Stat.center@-1,50.5",
			w: 48,
			h: 33,
			kind: "ctl",
			label: "Stat",
			fontSize: 14,
		},
		{
			id: "StatM",
			at: "StatW.center@2.5,107.5",
			w: 39,
			h: 24,
			kind: "ctl",
			label: "stat",
			fontSize: 13,
		},
		{
			id: "StatF",
			at: "StatM.center@-2,561",
			w: 41,
			h: 24,
			kind: "ctl",
			label: "stat",
			fontSize: 13,
		},
		{
			id: "CC",
			at: "origin.center@-151.5,-76",
			w: 50,
			h: 40,
			kind: "hw",
			label: "CC",
			fontSize: 15,
		},
		{
			id: "ALUA",
			at: "ALUshape.center@-33.5,52.5",
			w: 52,
			h: 40,
			kind: "blk",
			label: "ALU\nA",
			fontSize: 15,
		},
		{
			id: "ALUB",
			at: "ALUA.center@67,0",
			w: 54,
			h: 40,
			kind: "blk",
			label: "ALU\nB",
			fontSize: 15,
		},
		{
			id: "ALUfun",
			at: "ALUshape.center@134,-5.5",
			w: 51,
			h: 40,
			kind: "blk",
			label: "ALU\nfun.",
		},
		{
			id: "dstEbox",
			at: "ALUfun.center@55.5,-1",
			w: 44,
			h: 24,
			kind: "blk",
			label: "dstE",
		},
		{
			id: "DMem",
			at: "origin.center@22,-272.5",
			w: 89,
			h: 56,
			kind: "hw",
			label: "数据\n存储器",
			fontSize: 15,
		},
		{
			id: "Memctrl",
			at: "DMem.center@-134.5,8.5",
			w: 54,
			h: 40,
			kind: "ctl",
			label: "Mem.\nControl",
			fontSize: 12,
		},
		{
			id: "Addr",
			at: "DMem.center@-26,62.5",
			w: 45,
			h: 32,
			kind: "ctl",
			label: "地址",
		},
		{
			id: "RFc1",
			at: "origin.center@150.5,103",
			w: 42,
			h: 24,
			kind: "blk",
			label: "dstE",
			fontSize: 14,
		},
		{
			id: "RFc2",
			at: "RFc1.center@45,0",
			w: 42,
			h: 24,
			kind: "blk",
			label: "dstM",
			fontSize: 14,
		},
		{
			id: "RFc3",
			at: "RFc2.center@45,0",
			w: 42,
			h: 24,
			kind: "blk",
			label: "srcA",
			fontSize: 14,
		},
		{
			id: "RFc4",
			at: "RFc3.center@45,0",
			w: 42,
			h: 24,
			kind: "blk",
			label: "srcB",
			fontSize: 14,
		},
		{
			id: "RFA",
			at: "RFc1.center@-87.5,60",
			w: 99,
			h: 56,
			kind: "hw",
			label: "寄存器\n文件",
			fontSize: 15,
		},
		{
			id: "SelA",
			at: "RFc1.center@-155,4",
			w: 56,
			h: 40,
			kind: "ctl",
			label: "Select\nA",
			fontSize: 14,
		},
		{
			id: "IMem",
			at: "origin.center@-152.5,304.5",
			w: 192,
			h: 51,
			kind: "hw",
			label: "指令内存",
			fontSize: 16,
		},
		{
			id: "PCinc",
			at: "IMem.center@218,5",
			w: 82,
			h: 53,
			kind: "hw",
			label: "PC增加",
			fontSize: 15,
		},
		{
			id: "PredPC",
			at: "PCinc.center@102,-34.5",
			w: 82,
			h: 44,
			kind: "ctl",
			label: "Predict\nPC",
			fontSize: 17,
		},
		{
			id: "SelPC",
			at: "IMem.center@-2,79",
			w: 72,
			h: 41,
			kind: "ctl",
			label: "Select\nPC",
			fontSize: 17,
		},
		{
			id: "ALUshape",
			at: "CC.center@112.5,0.5",
			w: 104,
			h: 37,
			kind: "hw",
			shape: trapezoid(24, "top"),
			strokeWidth: 2.4,
		},
	],
	edges: [
		// Stat
		sig(["StatW.top@1", "Stat.bottom"]),
		sig(["Wc1.top@0.5", "StatW.bottom@1"]),
		sig(["StatM.top@-0.5", "Wc1.bottom@1.5"]),
		sig(["Mc1.top@1.5", "StatM.bottom@-0.5"]),
		sig(["Ec1.top@2", "Mc1.bottom@1.5"]),
		sig(["Dc1.top@0.5", "Ec1.bottom@2"]),
		sig(["StatF.top@1.5", "Dc1.bottom@0.5"]),
		// icode
		sig(["Mc2.top@2.5", "Wc2.bottom@2"]),
		sig(["Ec2.top@2", "Mc2.bottom@2.5"]),
		sig(["Dc2.top@1", "Ec2.bottom@2"]),

		bus(["Mc6.top@5.5", "Wc4.bottom@5"]),
		bus([
			"Mc6.top@5.5,-14",
			"Addr.bottom@-12.5;Mc6.top@5.5,-14",
			"Addr.bottom@-12.5",
		]),
		bus(["Mc7.top@-1", "Mc7.top@-1;DMem.bottom"]), // MvalA-> 数据存储器
		bus(["Wc5.bottom@-1;DMem.top", "Wc5.bottom@-1"]), // 数据存储器 -> WvalM
		sig(["Mc9.top@1", "Wc7.bottom@1"]),
		sig(["Mc10.top@1", "Wc8.bottom@1"]),
		ctl(["Memctrl.right@-9", "DMem.left@-0.5"]),
		ctl(["Memctrl.right@10", "DMem.left@18.5"]),
		bus(["Addr.top@1.5", "DMem.bottom@-24.5"]),
		bus([
			"Mc7.top@-1,-14",
			"Addr.bottom@7.5;Mc7.top@-1,-14",
			"Addr.bottom@7.5",
		]),

		bus([
			"Mc7.top@-1,-14",
			"origin.center@332.5,376;Mc7.top@-1,-14",
			"origin.center@332.5,376",
			"SelPC.right@-7",
		]),
		bus([
			"Wc5.top@-1",
			"Wc5.top@-1,-13.5",
			"origin.center@342,390;Wc5.top@-1,-13.5",
			"origin.center@342,390",
			"SelPC.right@7",
		]),
		bus(["origin.center@342,390;RFA.right@-12", "RFA.right@-12"]), // WvalM -> RF-M
		bus([
			"Wc4.top@5",
			"Wc4.top@5,-27.5",
			"origin.center@351.5,182;Wc4.top@5,-27.5",
			"origin.center@351.5,182;RFA.right@19",
			"RFA.right@19",
		]),

		ctl(["CC.top", "Mc4.bottom@3"]),
		ctl(["CC.top@0,-12", "dstEbox.top@-8;CC.top@0,-12", "dstEbox.top@-8"]),
		bus(["ALUshape.top", "Mc6.bottom@5.5"]),
		ctl(["ALUshape.center@-38.5,-8.5", "CC.right@-8"]),
		sig(["ALUfun.left@-3", "ALUshape.center@36.5,-8.5"]),
		bus([
			"Ec6.top@-0.5",
			"Ec6.top@-0.5,-14",
			"ALUA.bottom@10;Ec6.top@-0.5,-14",
			"ALUA.bottom@10",
		]),
		bus(["ALUA.top@-10;Ec5.top", "ALUA.bottom@-10"]),
		bus([
			"Ec6.top@-0.5,-14",
			"Mc7.bottom@-0.5;Ec6.top@-0.5,-14",
			"Mc7.bottom@-0.5",
		]),

		bus([
			"Ec7.top@-1",
			"Ec7.top@-1,-28",
			"ALUB.bottom@1;Ec7.top@-1,-28",
			"ALUB.bottom@1",
		]),
		sig(["Ec8.top@0.5", "dstEbox.bottom@3"]),
		sig(["dstEbox.top@3", "Mc9.bottom@1"]),
		sig(["Ec9.top@1", "Mc10.bottom@1"]),
		bus(["RFA.top@23.5", "Ec7.bottom@-1"]),
		bus(["SelA.top@3", "Ec6.bottom@-1"]),

		sig(["RFc1.top@1", "Ec8.bottom@-1.5"]),
		sig(["RFc2.top", "Ec9.bottom@-1"]),
		sig(["RFc3.top", "Ec10.bottom@0"]),
		sig(["RFc4.top", "Ec11.bottom@1"]),

		bus(["Dc6.top@-26", "Ec5.bottom@19"]), // DvalC -> EvalC
		bus(["RFA.top@-16", "RFA.top@-16;SelA.right", "SelA.right"]), // RF-A -> SelA
		bus([
			"Dc8.top@-1",
			"Dc8.top@-1,-14.5",
			"SelA.bottom@3;Dc8.top@-1,-14.5",
			"SelA.bottom@3",
		]), // DvalP -> SelA
		...[
			["IMem.top@-88", "Dc2.bottom"],
			["IMem.top@-47", "Dc3.bottom@-3"],
			["IMem.top@-2", "Dc4.bottom@-1.5"],
			["IMem.top@41", "Dc5.bottom@-2"],
		].map((points) => sig(points as Place[])),
		bus(["IMem.top@83", "Dc6.bottom@-26"]),
		sig(["IMem.top@-88;StatF.right", "StatF.right"]), // IMem -> StatF
		ctl(["IMem.left", "StatF.bottom;IMem.left", "StatF.bottom"]),

		bus(["IMem.top@83;PredPC.left@-15", "PredPC.left@-15"]),
		bus(["PCinc.top;PredPC.left", "PredPC.left"]),

		bus(["PCinc.top", "Dc8.bottom@-1"]),
		bus(["SelPC.top@4,-9", "PCinc.bottom;SelPC.top@4,-9", "PCinc.bottom"]),

		bus(["SelPC.top@4", "IMem.bottom@2"]),
		bus(["Fc2.top@-1", "SelPC.bottom@3"]),
		bus([
			"PredPC.bottom@-1",
			"PredPC.bottom@-1;950",
			"Fc2.bottom@-1;950",
			"Fc2.bottom@-1",
		]),

		ctl([
			"Mc4.top@3",
			"Mc4.top@3,-14",
			"13;Mc4.top@3,-14",
			"13;SelPC.left",
			"SelPC.left",
		]),
		ctl(["DMem.left;StatM.right", "StatM.right"]),

		bus(["ALUA.top", "ALUA.top;ALUshape.bottom"]),
		bus(["ALUB.top", "ALUB.top;ALUshape.bottom"]),
	],
	dots: [
		{ at: "Mc7.top@-1,-14", r: 3.5, color: "teal" },
		{ at: "PCinc.top@0,-8", r: 3.5, color: "teal" },
		{ at: "IMem.top@83,-19", r: 3.5, color: "teal" },
		{ at: "IMem.bottom@2,24", r: 3.5, color: "teal" },
		{ at: "Ec6.top@-0.5,-14", r: 3.5, color: "teal" },
		{ at: "Mc6.top@5.5,-14", r: 3.5, color: "teal" },
		{ at: "origin.center@342,390;RFA.right@-12", r: 3.5, color: "teal" },
		{ at: "CC.top@0,-12", r: 3, color: "indigo" },
		{ at: "StatF.right@24,0", r: 3, color: "amber" },
	],
	texts: [
		...(["写回", "访存", "执行", "译码", "取指"] as const).map((text, i) => ({
			at: `origin.center@-342.5,${-424 + i * 192}`,
			text,
			fontSize: 16,
		})),
		{ at: "origin.center@-312.5,-366", text: "W_stat" },
		{ at: "origin.center@-320.5,-314", text: "m_stat" },
		{ at: "origin.center@-154.5,-301", text: "dmem_error" },
		{ at: "origin.center@77.5,-312", text: "数据出口", fontSize: 14 },
		{ at: "origin.center@-60.5,-282", text: "读", fontSize: 15 },
		{ at: "origin.center@-60.5,-241", text: "写", fontSize: 15 },
		{ at: "origin.center@77.5,-227", text: "数据入口", fontSize: 14 },
		{ at: "origin.center@-312.5,-190", text: "M_stat" },
		{ at: "origin.center@-206.5,-183", text: "M_Cnd" },
		{ at: "origin.center@249.5,-183", text: "M_valA" },
		{ at: "origin.center@-177.5,-111", text: "e_Cnd" },
		{ at: "origin.center@-312.5,23", text: "E_stat" },
		{ at: "origin.center@262.5,81", text: "d_srcA" },
		{ at: "origin.center@308.5,81", text: "d_srcB" },
		{ at: "origin.center@53.5,96", text: "d_rvalA" },
		{ at: "origin.center@248.5,140", text: "W_valM" },
		{ at: "origin.center@248.5,170", text: "W_valE" },
		{ at: "RFA.center@-15.5,-22", text: "A", fontSize: 12 },
		{ at: "RFA.center@24.5,-22", text: "B", fontSize: 12 },
		{ at: "RFA.center@40.5,-13", text: "M", fontSize: 12 },
		{ at: "RFA.center@40.5,18", text: "E", fontSize: 12 },
		{ at: "origin.center@-312.5,197", text: "D_stat" },
		{ at: "origin.center@-324.5,257", text: "f_stat" },
		{
			at: "origin.center@-320.5,295",
			text: "imem_error\n  instr_valid",
			fontSize: 11,
		},
		{ at: "origin.center@-194.5,352", text: "f_pc" },
		{ at: "ALUshape.center@1.5,-0.5", text: "ALU", fontSize: 15 },
		{ at: "origin.center@247.5,365", text: "M_valA" },
		{ at: "origin.center@247.5,401", text: "W_valM" },
	],
};
