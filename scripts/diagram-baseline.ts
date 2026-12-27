/**
 * Diagram 回归门控：从 astro build 产物中抽取 <figure class="dfd"> 里的 SVG，
 * 规范化后存为基线 / 与已存基线对比。
 *
 * 用法（先 pnpm astro build）：
 *   npx tsx scripts/diagram-baseline.ts extract   # dist → scripts/diagram-baselines/<slug>/<n>.svg
 *   npx tsx scripts/diagram-baseline.ts compare   # dist vs 基线，有差异时退出码 1
 *
 * 规范化（extract/compare 同一函数，保证可比）：
 *   - 每个标签内属性按名字排序（防御属性顺序的无意义变化）
 *   - 空白折叠
 *   - 小数位 ≥ 4 的数值统一保留 3 位小数（锚点运算浮点噪声，如 93.70000000000002）
 */
import {
	existsSync,
	mkdirSync,
	readdirSync,
	readFileSync,
	rmSync,
	writeFileSync,
} from "node:fs";
import { join, relative } from "node:path";

const DIST = "dist";
const OUT = "scripts/diagram-baselines";
const FIGURE_RE = /<figure class="dfd"[^>]*>[\s\S]*?<\/figure>/g;
const SVG_RE = /<svg[\s\S]*?<\/svg>/;

/** 小数位 ≥ 4 的数字 → 3 位小数（+x.toFixed(3) 顺带去掉尾零） */
function roundNoise(s: string): string {
	return s.replace(/-?\d+\.\d{4,}/g, (n) => String(+Number(n).toFixed(3)));
}

/** 规范化一个 SVG 元素串 */
function normalize(svg: string): string {
	return svg
		.replace(/\s+/g, " ")
		.replace(
			/<([a-zA-Z][\w-]*)((?:\s+[\w-]+="[^"]*")*?)\s*(\/)?>/g,
			(_m, name: string, attrs: string, selfClose: string) => {
				const list = [...attrs.matchAll(/([\w-]+)="([^"]*)"/g)].map(
					([, k, v]) => `${k}="${roundNoise(v)}"`,
				);
				list.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
				const close = selfClose ? `</${name}>` : "";
				return `<${name} ${list.join(" ")}>${close}`;
			},
		);
}

/** 递归收集 dist 下所有 .html */
function walk(dir: string): string[] {
	if (!existsSync(dir)) return [];
	return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
		const p = join(dir, e.name);
		if (e.isDirectory()) return walk(p);
		return e.name.endsWith(".html") ? [p] : [];
	});
}

/** dist → [{ slug, n, svg }] */
function extract(): { slug: string; n: number; svg: string }[] {
	const out: { slug: string; n: number; svg: string }[] = [];
	for (const file of walk(DIST).sort()) {
		const html = readFileSync(file, "utf8");
		const figures = [...html.matchAll(FIGURE_RE)];
		if (!figures.length) continue;
		const slug = relative(DIST, file)
			.replace(/(^|\/)index\.html$/, "")
			.replace(/\.html$/, "");
		figures.forEach((m, i) => {
			const svg = m[0].match(SVG_RE)?.[0];
			if (!svg) throw new Error(`${file} 第 ${i + 1} 个 figure 里找不到 <svg>`);
			out.push({ slug, n: i + 1, svg: normalize(svg) });
		});
	}
	return out;
}

function main(mode: "extract" | "compare") {
	const items = extract();
	if (!items.length) {
		console.error(
			`dist 里没有找到 <figure class="dfd">——先运行 pnpm astro build`,
		);
		process.exit(2);
	}
	console.log(
		`共抽取 ${items.length} 个图（${new Set(items.map((i) => i.slug)).size} 篇）`,
	);

	if (mode === "extract") {
		rmSync(OUT, { recursive: true, force: true });
		for (const { slug, n, svg } of items) {
			const dir = join(OUT, slug);
			mkdirSync(dir, { recursive: true });
			writeFileSync(join(dir, `${n}.svg`), `${svg}\n`);
		}
		console.log(`已写入 ${OUT}/`);
		return;
	}

	let bad = 0;
	for (const { slug, n, svg } of items) {
		const f = join(OUT, slug, `${n}.svg`);
		if (!existsSync(f)) {
			console.log(`MISSING 基线不存在: ${slug}/${n}.svg`);
			bad++;
			continue;
		}
		const base = readFileSync(f, "utf8").trimEnd();
		if (base !== svg) {
			console.log(`DIFF ${slug}/${n}.svg`);
			bad++;
		}
	}
	// 基线里有、产物里没有的
	const seen = new Set(items.map((i) => `${i.slug}/${i.n}`));
	for (const file of walk(OUT)) {
		if (!file.endsWith(".svg")) continue;
		const rel = relative(OUT, file)
			.replace(/\.svg$/, "")
			.replace(/\/(\d+)$/, "/$1");
		const [, slug, n] = rel.match(/^(.*)\/(\d+)$/) ?? [];
		if (slug && !seen.has(`${slug}/${n}`)) {
			console.log(`EXTRA 基线多余: ${slug}/${n}.svg`);
			bad++;
		}
	}
	if (bad) {
		console.log(`\n${bad} 处差异 —— 回归门控未通过`);
		process.exit(1);
	}
	console.log("基线对比：全部一致 ✓");
}

main(process.argv[2] === "compare" ? "compare" : "extract");
