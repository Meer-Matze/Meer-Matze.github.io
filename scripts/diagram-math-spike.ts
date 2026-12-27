/**
 * P3 数学实验（spike，不动主代码）
 *
 * 对比两条路线在 SVG 内嵌公式时的表现：
 *   A. MathJax tex2svg（构建期）→ 纯 SVG 子树，可直接嵌入外层 <svg>
 *   B. KaTeX → HTML（站点正文用的管线），嵌 SVG 需 foreignObject（Safari 风险点）
 *
 * 检查项（对应计划 §5 判定门槛）：
 *   1. \text{中文}：MathJax 输出的是 <text>（依赖外部字体、宽度估算）还是 path？
 *   2. 产物自包含性：MathJax 默认 fontCache 会在多个公式间共享 <defs>（id 冲突）？
 *   3. 尺寸单位：MathJax 输出 ex 单位的 width/height（需换算成 px）？
 *   4. 暗色主题：文字色是否可用 currentColor 控制？
 *
 * 运行：npx tsx scripts/diagram-math-spike.ts（依赖 devDependencies 的 mathjax-full）
 * 依赖：pnpm add -D mathjax-full
 */
import { writeFileSync } from "node:fs";
import { LiteAdaptor } from "mathjax-full/js/adaptors/liteAdaptor.js";
import { RegisterHTMLHandler } from "mathjax-full/js/handlers/html.js";
import { TeX } from "mathjax-full/js/input/tex.js";
import { mathjax as mj } from "mathjax-full/js/mathjax.js";
import { SVG } from "mathjax-full/js/output/svg.js";

const adaptor = new LiteAdaptor();
RegisterHTMLHandler(adaptor);
const tex = new TeX();
const svgOut = new SVG({ fontCache: "none" }); // 门槛 2：避免跨公式 id 冲突
const doc = mj.document("", { InputJax: tex, OutputJax: svgOut });

const CASES = [
	{ name: "纯英文", tex: "\\mathrm{AMAT} = T_h + m \\cdot T_p" },
	{
		name: "中文 \\text",
		tex: "\\mathrm{MAP}: \\text{虚拟地址} \\to \\text{物理地址}",
	},
	{
		name: "上下标与分式",
		tex: "\\frac{2^{10}\\,\\text{字节}}{\\text{页大小 } P}",
	},
];

const out: string[] = [];
out.push("# Diagram 数学 spike 产物\n");

for (const c of CASES) {
	const node = doc.convert(c.tex);
	const html = adaptor.outerHTML(node);
	// 统计
	const textCount = (html.match(/<text/g) ?? []).length;
	const pathCount = (html.match(/<path/g) ?? []).length;
	const useCount = (html.match(/<use/g) ?? []).length;
	const defCount = (html.match(/<defs/g) ?? []).length;
	const idCount = (html.match(/xlink:href="#/g) ?? []).length;
	const exSize = html.match(/width="([\d.]+)ex" height="([\d.]+)ex"/);
	const fill = html.match(/fill="(currentColor|[^"]{1,30})"/)?.[1];

	out.push(`## ${c.name}\n`);
	out.push("```tex");
	out.push(c.tex);
	out.push("```\n");
	out.push(
		`- <text> 元素：${textCount}（中文回退为 text，宽度依赖浏览器字体度量/估算）`,
	);
	out.push(`- <path> 元素：${pathCount}（数学符号字形，自包含）`);
	out.push(
		`- <use>/<defs>：${useCount}/${defCount}（fontCache: none 时应为 0/0）`,
	);
	out.push(`- xlink:href 引用数：${idCount}`);
	out.push(
		`- ex 尺寸：${exSize ? `${exSize[1]}ex × ${exSize[2]}ex（需 ex→px 换算，随 fontSize 变化）` : "未匹配"}`,
	);
	out.push(`- 首个 fill：${fill ?? "无"}（currentColor 可跟随明暗主题）`);
	out.push("");

	// 存原始 SVG 供人工目检
	const svg = html.match(/<svg[\s\S]*<\/svg>/)?.[0] ?? "";
	writeFileSync(
		`scripts/diagram-math-spike-${c.name}.svg`,
		`<!-- ${c.tex} -->\n${svg}\n`,
	);
}

out.push("## 初步结论\n");
out.push("1. MathJax 的数字/符号字形是 path（自包含、缩放无损）；");
out.push(
	"2. \\text{中文} 回退为 <text> 元素：字体走系统回退，宽度由 MathJax 估算——",
);
out.push(
	"   在字形度量与浏览器实际渲染不一致时可能错位（计划 §5 的核心风险点）；",
);
out.push(
	"3. fontCache:'none' 后无 <use>/<defs>，多公式可独立嵌入，id 不冲突；",
);
out.push(
	"4. 尺寸以 ex 计，接入时需按当前 fontSize 做 ex→px 换算（实测校准）；",
);
out.push("5. 颜色可控（currentColor 或统一替换 fill 值为明暗 CSS 变量对）。");
out.push("");
out.push(
	"剩余门槛（需真实浏览器）：Safari 上 foreignObject 路线的行为、缩放清晰度、",
);
out.push("与正文 KaTeX 的观感对比——本地 node 无法判定，接入前须人工目检。");

writeFileSync("scripts/diagram-math-spike.md", out.join("\n"));
console.log(out.join("\n"));
