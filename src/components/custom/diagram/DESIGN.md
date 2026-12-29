# Diagram 设计决策

修改本目录（尤其是重构、加语法、加图元）前先读这里。
用法见 [`../README.md`](../README.md)，本文只记录**为什么这样做、为什么不那样做**。
现况基于 2026-12-29 的工作（相对化与 `origin` 迁移完成；设计决策自 `4233d53` 起未变）。

## 1. 现状

```
Spec（MDX / diagrams.ts）
  → validate.ts   字段白名单
  → style.ts      默认值与预设层叠
  → registry.ts   锚点登记与递归解析
  → compile.ts    按固定顺序生成 Scene
  → Diagram.astro 只遍历输出 SVG
```

绘制顺序：boxes → edges → paths → braces → dots → texts → debug。后画的盖住先画的。

## 2. 必须保持的约束

| 约束 | 理由 |
| --- | --- |
| 零客户端 JS | 图是静态内容，计算都在构建期完成 |
| 渲染层不做几何、布局、默认值决策 | 这些放在纯函数里才好测 |
| 新增字段要同步 `types.ts` 和 `validate.ts` | MDX 的 props 没有类型检查，白名单是构建期防线 |
| 错误在构建期报出并带位置 | 静默画错比构建失败更难发现 |
| 单段纯字符串保持单层 `<tspan>` | 保证重构前后产物可直接对比 |
| 彩色 run 输出 `class="f"` 和明暗变量 | `theme.css` 按类着色，曾因此丢失颜色 |

## 3. 已做的改动与理由

| 改动 | 理由 |
| --- | --- |
| `x/y` 统一为 `at`（破坏性） | 所有位置都能用锚点；只留一套写法 |
| 节点和 strip 有 `pivot` | 指定新图元的哪个点对齐 `at` |
| 内置 `origin`（画布中心） | 根元素挂在它上面，改画布大小时不用逐个移位 |
| 递归解析锚点 | 引用不依赖声明顺序；循环引用能给出完整链路 |
| label 和 texts 走同一文字管线 | 避免两套接口、两套实现 |
| `texts.color` 改为 `textColor` | 与其他文字样式字段一致 |
| Span 数组支持部分样式和上下标 | 覆盖现有图的需求，不需要解析字符串 |
| `debug` 开关 | 手写图时能看到网格、包围盒和锚点 |
| 复杂图可放 `diagrams.ts` | 有类型检查和补全 |

相对化与 `origin` 迁移已覆盖全部 6 篇含图文章的 34 张图：根元素挂到 `origin.center@dx,dy`，依附的盒子、文字、连线端点、大括号改用相对锚点；没有合适参照物的独立坐标（如部分走线拐点、刻度标签、画布边界）仍保留绝对值。之后新增图沿用同样写法。

## 4. 决定不做的事

要推翻某一条，先说明"重新考虑的条件"已经出现。

| 不做 | 理由 | 重新考虑的条件 |
| --- | --- | --- |
| `via` 正交走线 | 要在脑中模拟展开规则才知道拐点位置；`;` 复合锚点每个点都直接可见 | 复合锚点表达不了的走线反复出现 |
| `origin@dx,dy` 简写 | `origin.center@dx,dy` 已能表达，不增加第二种写法 | 无 |
| 字符串行内标记 | `*p`、`~mask`、`x^y` 容易误解析 | 有明确的显式开启设计 |
| 文字的边锚点 | 构建期没有字体度量，连线会穿过文字 | 引入可靠的字体度量 |
| 图内数学公式 | MathJax 的中文按 1em 步进会错位；KaTeX + foreignObject 未在 Safari 验证 | 真有图需要公式，且这两点已解决 |
| `polys` 多边形图元 | 金字塔用折线即可，无其他需求 | 出现需要填充的任意多边形 |
| 曲线边、转角圆角 | 现有图用不到 | 出现实际的图 |
| layout helpers | 与锚点字符串重叠，多一套写法 | 同一段定位代码大量重复 |
| 拆分 `geometry.ts` | 体量仍可读 | 新增一类几何，或修改时明显难定位 |

## 5. 容易写错的地方

- `left`/`right` 上的单个偏移改的是 y；水平偏移写 `@dx,0`。
- `x;y` 复合锚点：左半只取 x，右半只取 y。
- 文字和圆点的 id 只能引用 `.center`。
- `parts` 只接受字符串，`label` 和 `texts.text` 才接受 Span。
- `origin` 是保留 id。

## 6. 修改流程

1. 一次只做一类改动；重构和视觉变化分开提交。
2. 破坏性改动与全部文章的迁移放在同一个 PR。
3. 运行 `pnpm check`、`pnpm type-check`、`pnpm test:render`、`pnpm astro build`。
4. 声称"外观不变"的改动，要对比改动前后的 SVG：

```sh
git checkout a52c371 -- scripts/diagram-baseline.ts
pnpm astro build && npx tsx scripts/diagram-baseline.ts extract   # 改动前
# 进行修改
pnpm astro build && npx tsx scripts/diagram-baseline.ts compare   # 改动后
# 完成后删除取回的脚本和生成的基线，不提交
```

5. 视觉改动在明暗两种主题下用 `pnpm dev` 目检。
6. 改变了某条决定，就在同一个 PR 里更新本文。
