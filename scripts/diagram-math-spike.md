# Diagram 数学 spike（结论）

> 2026-12-27 P3 实验：MathJax `tex2svg`（构建期）路线的实测记录。
> 实验脚本与产物 SVG 已随评审删除（`scripts/diagram-math-spike-中文 \text.svg` 文件名含反斜杠，Windows 无法检出）；
> 结论保留于此。复现：`pnpm add -D mathjax-full`，用 LiteAdaptor + `new SVG({ fontCache: 'none' })` 对下列用例跑 `doc.convert` 即可。

## 用例与实测

### 纯英文

```tex
\mathrm{AMAT} = T_h + m \cdot T_p
```

- <path> 元素：12（数学符号字形，自包含）；<text>：0
- <use>/<defs>：0/0（fontCache: none 时应为 0/0）
- ex 尺寸：21.25ex × 2.27ex（需 ex→px 换算，随 fontSize 变化）
- fill：currentColor（可跟随明暗主题）

### 中文 \text

```tex
\mathrm{MAP}: \text{虚拟地址} \to \text{物理地址}
```

- <text> 元素：8（**中文逐字输出 text，固定 translate(1000,0) 步进 = 1em/字，无真实字体度量**）
- <path> 元素：5
- ex 尺寸：28.817ex × 2.149ex

### 上下标与分式

```tex
\frac{2^{10}\,\text{字节}}{\text{页大小 } P}
```

- <text> 元素：5；<path> 元素：5
- ex 尺寸：10.048ex × 5.475ex

## 结论与判定（对照计划 §5 门槛）

1. MathJax 的数字/符号字形是 path（自包含、缩放无损）；
2. **\text{中文} 的宽度问题是实锤的**：固定 1em/字步进，与实际字体度量无关；
3. fontCache:'none' 后无 <use>/<defs>，多公式可独立嵌入，id 不冲突；
4. 尺寸以 ex 计，接入时需按当前 fontSize 做 ex→px 换算（实测校准）；
5. 颜色可控（currentColor 或统一替换 fill 值为明暗 CSS 变量对）。

剩余门槛（需真实浏览器）：Safari 上 foreignObject 路线的行为、缩放清晰度、
与正文 KaTeX 的观感对比——本地 node 无法判定，接入前须人工目检。