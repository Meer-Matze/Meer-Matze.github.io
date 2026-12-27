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
	x0 = 220,
	y0 = 90,
	dx = 88,
	dy = 58,
): DiagramSpec["boxes"] =>
	rows
		.flatMap((row, r) =>
			row.map((label: string, c: number) =>
				label
					? {
							at: [x0 + c * dx, y0 + r * dy] as [number, number],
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
						}
					: null,
			),
		)
		.filter((b): b is NonNullable<typeof b> => b !== null);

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
			at: [388, 102.5],
			w: 481,
			h: 40,
			kind: "ctl",
			label: "新 PC",
		},
		{
			id: "newpc",
			at: [418, 43.5],
			w: 74,
			h: 37,
			kind: "net",
			font: "serif",
			label: "新PC",
		},
		// ── 状态 ──
		{
			id: "statSig",
			at: [190, 155.5],
			w: 52,
			h: 34,
			kind: "net",
			label: "Stat",
		},
		{
			id: "stat",
			at: [188, 212],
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
			at: [370, 311],
			w: 72,
			h: 51,
			kind: "blk",
			label: "内存\n控制",
		},
		{
			id: "dmem",
			at: [511, 312],
			w: 108,
			h: 70,
			kind: "hw",
			label: "数据\n内存",
		},
		{ id: "valM", at: [525, 233], kind: "net", label: "valM" },
		{ id: "addr", at: [477, 383], w: 56, h: 39, kind: "blk", label: "地址" },
		{ id: "data", at: [544, 383], w: 57, h: 39, kind: "blk", label: "数据" },
		// ── 执行 ──
		{ id: "Cnd", at: [320, 459], kind: "net", label: "Cnd" },
		{ id: "valE", at: [433, 459], kind: "net", label: "valE" },
		{ id: "cc", at: [321, 521], w: 57, h: 41, kind: "hw", label: "CC" },
		{
			id: "alu",
			at: [436, 516],
			w: 132,
			h: 47,
			kind: "hw",
			shape: trapezoid(28, "top"),
		},
		{
			id: "alufun",
			at: [615, 511],
			w: 67,
			h: 53,
			kind: "blk",
			label: "ALU\nfun.",
		},
		{ id: "aluA", at: [388, 576], w: 67, h: 46, kind: "blk", label: "ALU\nA" },
		{ id: "aluB", at: [482, 576], w: 67, h: 46, kind: "blk", label: "ALU\nB" },
		// ── 译码 / 写回 ──
		...(["valA", "valB", "dstE", "dstM", "srcA", "srcB"] as const).map(
			(id, i) => ({
				id,
				at: [564 + i * 52, 666] as [number, number],
				kind: "net" as const,
				label: id,
			}),
		),
		...(["dstE_box", "dstM_box", "srcA_box", "srcB_box"] as const).map(
			(id, i) => ({
				id,
				at: [668 + i * 52, 717] as [number, number],
				kind: "reg" as const,
				label: id.replace("_box", ""),
			}),
		),
		{ id: "rf", at: [597, 776], w: 109, h: 68, kind: "hw" },
		// ── 取指 ──
		...(["icode", "ifun", "rA", "rB", "valC"] as const).map((id, i) => ({
			id,
			at: [233 + i * 55, 841] as [number, number],
			kind: "net" as const,
			fontSize: 15,
			label: id,
		})),
		{ id: "valP", at: [530, 841], kind: "net", fontSize: 15, label: "valP" },
		{
			id: "imem",
			at: [343, 904],
			w: 245,
			h: 50,
			kind: "hw",
			label: "指令内存",
		},
		{
			id: "pcinc",
			at: [530, 904],
			w: 100,
			h: 50,
			kind: "hw",
			label: "PC\n增加",
		},
		{ id: "pc", at: [347, 974], w: 83, h: 32, kind: "blk", rx: 0, label: "PC" },
	],
	edges: [
		// ───── 新 PC 回路 ─────
		bus(["pcsel.top@30", "newpc.bottom"]),
		bus([
			"newpc.top",
			[418, 11.5],
			[889.5, 11.5],
			[889.5, 1010.5],
			[347, 1010.5],
			"pc.bottom",
		]),

		// ───── 送入新 PC 选择器 ─────
		bus(["valC.top", [454, 644.5], [258, 644.5], "pcsel.bottom@-130"]), // valC
		bus(["valM.top@-0.5", "pcsel.bottom@136.5"]), // valM
		bus([[528.5, 460.5], [613.5, 460.5], "pcsel.bottom@225.5"]), // valP
		sig(["icode.top", "pcsel.bottom@-155"]), // icode
		ctl(["Cnd.top@1", "pcsel.bottom@-67"]), // Cnd

		// ───── 状态 ─────
		sig(["stat.top@1", "statSig.bottom@-1"]),
		sig([[233, 270], [189, 270], "stat.bottom@1"]), // icode → stat
		ctl(["dmem.top@-38", [473, 259], [205, 259], "stat.bottom@17"]), // dmem_error
		ctl(["imem.left@5", [173, 909], "stat.bottom@-15"]), // imem_error / instr_valid

		// ───── 访存 ─────
		bus(["dmem.top@13.5", "valM.bottom@-0.5"]),
		ctl(["memctl.right@-11", "dmem.left@-12"]), // 读
		ctl(["memctl.right@13", "dmem.left@12"]), // 写
		bus(["addr.top@10", "dmem.bottom@-24"]),
		bus(["data.top@-12", "dmem.bottom@21"]),
		bus([
			"valE.top",
			[433, 432.5],
			[861.5, 432.5],
			[861.5, 791.5],
			"rf.right@15.5",
		]), // valE → 寄存器文件 E
		bus([[470.5, 432.5], "addr.bottom@-6.5"]), // valE → 地址
		bus(["valA.top@-0.5", "data.bottom@19.5"]), // valA → 数据
		bus([[563.5, 421.5], [493, 421.5], "addr.bottom@16"]), // valA → 地址
		bus(["valP.top@-1.5", "data.bottom@-15.5"]), // valP → 数据
		bus([[524.5, 185], [876.5, 185], [876.5, 756], "rf.right@-20"]), // valM → 寄存器文件 M

		// ───── 执行 ─────
		sig(["alu.top@-2", "valE.bottom@1"]), // ALU → valE
		ctl(["cc.top", "Cnd.bottom@1"]), // CC → Cnd
		sig([[381, 518], "cc.right@-3"]), // ALU → CC
		sig(["alufun.left", [488, 511]]), // ALU fun → ALU
		bus(["aluA.top@-1", "alu.bottom@-49"], { arrow: "none" }),
		bus(["aluB.top@1", "alu.bottom@47"], { arrow: "none" }),
		bus([[377.5, 644.5], "aluA.bottom@-10.5"]), // valC → ALU A
		bus([[563.5, 629], [410, 629], "aluA.bottom@22"]), // valA → ALU A
		bus(["valB.top@-1.5", [614.5, 617], [481.5, 617], "aluB.bottom@-0.5"]), // valB → ALU B
		ctl([[321, 414], [278, 414], [278, 717], "dstE_box.left"]), // Cnd → dstE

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
		bus([[347, 949.5], [537, 949.5], "pcinc.bottom@7"]),
	],
	dots: [
		// 分叉点
		...[
			[524.5, 185],
			[470.5, 432.5],
			[563.5, 421.5],
			[563.5, 629],
			[377.5, 644.5],
			[528.5, 460.5],
			[347, 949.5],
		].map(([x, y]) => ({
			at: [x, y] as [number, number],
			r: 3.5,
			color: "teal",
		})),
		{ at: [233, 270], r: 3, color: "amber" },
		{ at: [321, 414], r: 3, color: "indigo" },
	],
	texts: [
		// 阶段名
		{ at: [59, 336], text: "访存" },
		{ at: [59, 519], text: "执行" },
		{ at: [59, 757], text: "译码" },
		{ at: [59, 898], text: "取指" },
		{ at: [90, 152], text: "程序计数器" },
		{ at: [77, 179], text: "(PC)更新" },
		// 信号与端口名
		{ at: [404, 243], text: "dmem_error", font: "mono", fontSize: 19 },
		{ at: [101, 829], text: "instr_valid", font: "mono", fontSize: 19 },
		{ at: [106, 861], text: "imem_error", font: "mono", fontSize: 19 },
		{ at: [426, 286], text: "读" },
		{ at: [424, 336], text: "写" },
		{ at: [572, 265], text: "数据出口" },
		{ at: [758, 813], text: "写回" },
		{ at: [436, 521], text: "ALU" },
		// 寄存器文件
		{ at: [597, 785], text: "寄存器\n文件" },
		{ at: [574, 752], text: "A" },
		{ at: [618, 752], text: "B" },
		{ at: [642, 755], text: "M" },
		{ at: [642, 790], text: "E" },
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
			at: [33, y] as [number, number],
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
			at: [98, 30],
			w: 40,
			h: 27,
			kind: "net",
			label: "Stat",
			fontSize: 12,
		},
		{
			id: "StatW",
			at: [97, 80.5],
			w: 48,
			h: 33,
			kind: "ctl",
			label: "Stat",
			fontSize: 14,
		},
		{
			id: "StatM",
			at: [99.5, 188],
			w: 39,
			h: 24,
			kind: "ctl",
			label: "stat",
			fontSize: 13,
		},
		{
			id: "StatF",
			at: [97.5, 749],
			w: 41,
			h: 24,
			kind: "ctl",
			label: "stat",
			fontSize: 13,
		},
		{
			id: "CC",
			at: [231, 404],
			w: 50,
			h: 40,
			kind: "hw",
			label: "CC",
			fontSize: 15,
		},
		{
			id: "ALUA",
			at: [310, 457],
			w: 52,
			h: 40,
			kind: "blk",
			label: "ALU\nA",
			fontSize: 15,
		},
		{
			id: "ALUB",
			at: [377, 457],
			w: 54,
			h: 40,
			kind: "blk",
			label: "ALU\nB",
			fontSize: 15,
		},
		{
			id: "ALUfun",
			at: [477.5, 399],
			w: 51,
			h: 40,
			kind: "blk",
			label: "ALU\nfun.",
		},
		{ id: "dstEbox", at: [533, 398], w: 44, h: 24, kind: "blk", label: "dstE" },
		{
			id: "DMem",
			at: [404.5, 207.5],
			w: 89,
			h: 56,
			kind: "hw",
			label: "数据\n存储器",
			fontSize: 15,
		},
		{
			id: "Memctrl",
			at: [270, 216],
			w: 54,
			h: 40,
			kind: "ctl",
			label: "Mem.\nControl",
			fontSize: 12,
		},
		{ id: "Addr", at: [378.5, 270], w: 45, h: 32, kind: "ctl", label: "地址" },
		{
			id: "RFc1",
			at: [533, 583],
			w: 42,
			h: 24,
			kind: "blk",
			label: "dstE",
			fontSize: 14,
		},
		{
			id: "RFc2",
			at: [578, 583],
			w: 42,
			h: 24,
			kind: "blk",
			label: "dstM",
			fontSize: 14,
		},
		{
			id: "RFc3",
			at: [623, 583],
			w: 42,
			h: 24,
			kind: "blk",
			label: "srcA",
			fontSize: 14,
		},
		{
			id: "RFc4",
			at: [668, 583],
			w: 42,
			h: 24,
			kind: "blk",
			label: "srcB",
			fontSize: 14,
		},
		{
			id: "RFA",
			at: [445.5, 643],
			w: 99,
			h: 56,
			kind: "hw",
			label: "寄存器\n文件",
			fontSize: 15,
		},
		{
			id: "SelA",
			at: [378, 587],
			w: 56,
			h: 40,
			kind: "ctl",
			label: "Select\nA",
			fontSize: 14,
		},
		{
			id: "IMem",
			at: [230, 784.5],
			w: 192,
			h: 51,
			kind: "hw",
			label: "指令内存",
			fontSize: 16,
		},
		{
			id: "PCinc",
			at: [448, 789.5],
			w: 82,
			h: 53,
			kind: "hw",
			label: "PC增加",
			fontSize: 15,
		},
		{
			id: "PredPC",
			at: [550, 755],
			w: 82,
			h: 44,
			kind: "ctl",
			label: "Predict\nPC",
			fontSize: 17,
		},
		{
			id: "SelPC",
			at: [228, 863.5],
			w: 72,
			h: 41,
			kind: "ctl",
			label: "Select\nPC",
			fontSize: 17,
		},
		{
			id: "ALUshape",
			at: [343.5, 404.5],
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
		bus(["Mc6.top@5.5,-14", [366, 308], "Addr.bottom@-12.5"]),
		bus(["Mc7.top@-1", "Mc7.top@-1;DMem.bottom"]), // MvalA-> 数据存储器
		bus(["Wc5.bottom@-1;DMem.top", "Wc5.bottom@-1"]), // 数据存储器 -> WvalM
		sig(["Mc9.top@1", "Wc7.bottom@1"]),
		sig(["Mc10.top@1", "Wc8.bottom@1"]),
		ctl(["Memctrl.right@-9", "DMem.left@-0.5"]),
		ctl(["Memctrl.right@10", "DMem.left@18.5"]),
		bus(["Addr.top@1.5", "DMem.bottom@-24.5"]),
		bus(["Mc7.top@-1,-14", [386, 308], "Addr.bottom@7.5"]),

		bus(["Mc7.top@-1,-14", [715, 308], [715, 856], "SelPC.right@-7"]),
		bus([
			"Wc5.top@-1",
			[425, 113],
			[724.5, 113],
			[724.5, 870],
			"SelPC.right@7",
		]),
		bus([[724.5, 631], "RFA.right@-12"]), // WvalM -> RF-M
		bus(["Wc4.top@5", [343.5, 99], [734, 99], [734, 662], "RFA.right@19"]),

		ctl(["CC.top", "Mc4.bottom@3"]),
		ctl(["CC.top@0,-12", "dstEbox.top@-8;CC.top@0,-12", "dstEbox.top@-8"]),
		bus(["ALUshape.top", "Mc6.bottom@5.5"]),
		ctl([[305, 396], "CC.right@-8"]),
		sig(["ALUfun.left@-3", [380, 396]]),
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
		bus(["Dc8.top@-1", [448, 680], [381, 680], "SelA.bottom@3"]), // DvalP -> SelA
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
		{ at: [425, 308], r: 3.5, color: "teal" },
		{ at: [448, 755], r: 3.5, color: "teal" },
		{ at: [313, 740], r: 3.5, color: "teal" },
		{ at: [232, 834], r: 3.5, color: "teal" },
		{ at: [381.5, 508], r: 3.5, color: "teal" },
		{ at: [343.5, 308], r: 3.5, color: "teal" },
		{ at: [724.5, 631], r: 3.5, color: "teal" },
		{ at: [231, 372], r: 3, color: "indigo" },
		{ at: [142, 749], r: 3, color: "amber" },
	],
	texts: [
		...(["写回", "访存", "执行", "译码", "取指"] as const).map((text, i) => ({
			at: [40, 56 + i * 192] as [number, number],
			text,
			fontSize: 16,
		})),
		{ at: [70, 114], text: "W_stat" },
		{ at: [62, 166], text: "m_stat" },
		{ at: [228, 179], text: "dmem_error" },
		{ at: [460, 168], text: "数据出口", fontSize: 14 },
		{ at: [322, 198], text: "读", fontSize: 15 },
		{ at: [322, 239], text: "写", fontSize: 15 },
		{ at: [460, 253], text: "数据入口", fontSize: 14 },
		{ at: [70, 290], text: "M_stat" },
		{ at: [176, 297], text: "M_Cnd" },
		{ at: [632, 297], text: "M_valA" },
		{ at: [205, 369], text: "e_Cnd" },
		{ at: [70, 503], text: "E_stat" },
		{ at: [645, 561], text: "d_srcA" },
		{ at: [691, 561], text: "d_srcB" },
		{ at: [436, 576], text: "d_rvalA" },
		{ at: [631, 620], text: "W_valM" },
		{ at: [631, 650], text: "W_valE" },
		{ at: [430, 621], text: "A", fontSize: 12 },
		{ at: [470, 621], text: "B", fontSize: 12 },
		{ at: [486, 630], text: "M", fontSize: 12 },
		{ at: [486, 661], text: "E", fontSize: 12 },
		{ at: [70, 677], text: "D_stat" },
		{ at: [58, 737], text: "f_stat" },
		{ at: [62, 775], text: "imem_error\n  instr_valid", fontSize: 11 },
		{ at: [188, 832], text: "f_pc" },
		{ at: [345, 404], text: "ALU", fontSize: 15 },
		{ at: [630, 845], text: "M_valA" },
		{ at: [630, 881], text: "W_valM" },
	],
};
