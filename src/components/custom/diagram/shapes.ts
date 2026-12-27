// ─────────────────────────────────────────────────────────────
// shapes.ts —— 形状工厂：形状 = (包围盒) → 闭合 path 数据
//   框架不认识任何具体形状，只调用这个函数；新增形状 = 在这里多写一个函数。
//   锚点始终基于包围盒（不感知形状）：梯形/圆柱的上下边中点恰好在轮廓上，
//   但带偏移的锚点须自行保证落在轮廓范围内。
//   本文件只依赖类型，因此 tokens.ts 可以安全地引用它（避免 tokens ↔ geometry 循环依赖）。
// ─────────────────────────────────────────────────────────────
import type { Rect } from "./types";

type Pt = [number, number];
const f = (n: number) => +n.toFixed(3);
const poly = (pts: Pt[]) =>
	`M ${pts.map(([x, y]) => `${f(x)} ${f(y)}`).join(" L ")} Z`;

export type Side4 = "top" | "bottom" | "left" | "right";

/**
 * 等腰梯形。short 为窄边所在的一侧（默认 'bottom'：宽边在上作输入，窄边在下作输出）；
 * inset 为窄边两端各向内收缩的距离（px），须满足 0 ≤ inset < 该边长/2。
 */
export const trapezoid =
	(inset: number, short: Side4 = "bottom") =>
	({ x, y, w, h }: Rect): string => {
		const horizontal = short === "top" || short === "bottom";
		if (!["top", "bottom", "left", "right"].includes(short))
			throw new Error(`trapezoid: 未知的 short "${short}"`);
		if (!(inset >= 0 && inset * 2 < (horizontal ? w : h)))
			throw new Error(
				`trapezoid: inset=${inset} 超出范围（须 0 ≤ inset < ${(horizontal ? w : h) / 2}）`,
			);
		const R = x + w;
		const B = y + h;
		const pts: Record<Side4, Pt[]> = {
			bottom: [
				[x, y],
				[R, y],
				[R - inset, B],
				[x + inset, B],
			],
			top: [
				[x + inset, y],
				[R - inset, y],
				[R, B],
				[x, B],
			],
			right: [
				[x, y],
				[R, y + inset],
				[R, B - inset],
				[x, B],
			],
			left: [
				[x, y + inset],
				[R, y],
				[R, B],
				[x, B - inset],
			],
		};
		return poly(pts[short]);
	};

/**
 * 圆柱（数据库图标）。ry 为顶/底椭圆的纵向半径（px），须满足 2·ry ≤ 高度。
 * 轮廓 + 顶面前沿的一道弧线，合成一个 path。两个子路径必须同为顺时针：
 * 若绕向相反，重叠区缠绕数相加为 0，nonzero 填充会在顶面留下一个洞。
 */
export const cylinder =
	(ry = 10) =>
	({ x, y, w, h }: Rect): string => {
		if (!(ry > 0 && ry * 2 <= h))
			throw new Error(`cylinder: ry=${ry} 超出范围（须 0 < ry ≤ ${h / 2}）`);
		const rx = w / 2;
		const R = x + w;
		const B = y + h;
		const a = (sweep: 0 | 1, ex: number, ey: number) =>
			`A ${f(rx)} ${f(ry)} 0 0 ${sweep} ${f(ex)} ${f(ey)}`;
		return [
			`M ${f(x)} ${f(y + ry)}`,
			a(1, R, y + ry), // 顶面后沿（上半椭圆）
			`L ${f(R)} ${f(B - ry)}`,
			a(1, x, B - ry), // 右侧 → 底面前沿（下半椭圆）
			"Z", // 回到左侧起点
			`M ${f(R)} ${f(y + ry)}`,
			a(1, x, y + ry), // 顶面前沿（下半椭圆，从右到左，保持顺时针）
		].join(" ");
	};

/** 椭圆（信号名、状态等）。轮廓顺时针，两段半椭圆。 */
export const ellipse =
	() =>
	({ x, y, w, h }: Rect): string => {
		const rx = w / 2;
		const ry = h / 2;
		const cy = y + h / 2;
		const a = (ex: number) => `A ${f(rx)} ${f(ry)} 0 0 1 ${f(ex)} ${f(cy)}`;
		return `M ${f(x)} ${f(cy)} ${a(x + w)} ${a(x)} Z`;
	};
