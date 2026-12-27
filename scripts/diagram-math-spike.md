# Diagram 数学 spike 产物

## 纯英文

```tex
\mathrm{AMAT} = T_h + m \cdot T_p
```

- <text> 元素：0（中文回退为 text，宽度依赖浏览器字体度量/估算）
- <path> 元素：12（数学符号字形，自包含）
- <use>/<defs>：0/0（fontCache: none 时应为 0/0）
- xlink:href 引用数：0
- ex 尺寸：21.25ex × 2.27ex（需 ex→px 换算，随 fontSize 变化）
- 首个 fill：currentColor（currentColor 可跟随明暗主题）

## 中文 \text

```tex
\mathrm{MAP}: \text{虚拟地址} \to \text{物理地址}
```

- <text> 元素：8（中文回退为 text，宽度依赖浏览器字体度量/估算）
- <path> 元素：5（数学符号字形，自包含）
- <use>/<defs>：0/0（fontCache: none 时应为 0/0）
- xlink:href 引用数：0
- ex 尺寸：28.817ex × 2.149ex（需 ex→px 换算，随 fontSize 变化）
- 首个 fill：currentColor（currentColor 可跟随明暗主题）

## 上下标与分式

```tex
\frac{2^{10}\,\text{字节}}{\text{页大小 } P}
```

- <text> 元素：5（中文回退为 text，宽度依赖浏览器字体度量/估算）
- <path> 元素：5（数学符号字形，自包含）
- <use>/<defs>：0/0（fontCache: none 时应为 0/0）
- xlink:href 引用数：0
- ex 尺寸：10.048ex × 5.475ex（需 ex→px 换算，随 fontSize 变化）
- 首个 fill：currentColor（currentColor 可跟随明暗主题）

## 初步结论

1. MathJax 的数字/符号字形是 path（自包含、缩放无损）；
2. \text{中文} 回退为 <text> 元素：字体走系统回退，宽度由 MathJax 估算——
   在字形度量与浏览器实际渲染不一致时可能错位（计划 §5 的核心风险点）；
3. fontCache:'none' 后无 <use>/<defs>，多公式可独立嵌入，id 不冲突；
4. 尺寸以 ex 计，接入时需按当前 fontSize 做 ex→px 换算（实测校准）；
5. 颜色可控（currentColor 或统一替换 fill 值为明暗 CSS 变量对）。

剩余门槛（需真实浏览器）：Safari 上 foreignObject 路线的行为、缩放清晰度、
与正文 KaTeX 的观感对比——本地 node 无法判定，接入前须人工目检。