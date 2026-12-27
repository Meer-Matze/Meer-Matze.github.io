# Diagram API 文档

静态 SVG 示意图组件（`Diagram.astro`），零客户端 JS。明暗主题由 CSS 完成（`html.dark`）。

## 1. 基本用法

```mdx
import Diagram from "../components/diagram/Diagram.astro";

<Diagram
  width={520}
  height={200}
  label="加法器数据流"
  caption="图 1"
  defaults={{ font: "serif", fontSize: 16 }}
  boxes={[
    { id: "a", kind: "reg", at: [80, 60], label: "rA" },
    { id: "add", kind: "op", at: "a.right@100,0", pivot: "left", label: "+" },
  ]}
  edges={[{ points: ["a.right", "add.left"], color: "blue" }]}
  braces={[{ from: [40, 110], to: [300, 110], label: "一个周期" }]}
/>
```

不要加 `client:*` 指令。props 里可以直接写 JS 表达式（`.map`、展开、`export const` 复用）。

## 2. 顶层 props

| 字段                                            | 类型      | 默认       | 说明                                                 |
| ----------------------------------------------- | --------- | ---------- | ---------------------------------------------------- |
| `width`, `height`                               | number    | 必填       | viewBox 尺寸；渲染时 `max-width = width`，随容器缩小 |
| `label`                                         | string    | `'示意图'` | 无障碍标签（`aria-label`）                           |
| `caption`                                       | string    | 无         | 图注（`<figcaption>`）                               |
| `bg`                                            | Paint     | 跟随主题   | 背景色                                               |
| `debug`                                         | boolean   | `false`    | 叠加坐标网格（20px）、包围盒、锚点 id（调试用）      |
| `defaults`                                      | 见第 7 节 | —          | 整图默认字体/字号/颜色                               |
| `presets`                                       | 见第 6 节 | —          | 本图自定义盒子预设                                   |
| `boxes` `edges` `paths` `braces` `dots` `texts` | 数组      | `[]`       | 图元，见第 3–5 节                                    |

绘制顺序：`boxes`（数组顺序，后者覆盖前者）→ `edges` → `paths` → `braces` → `dots` → `texts`。
容器类盒子写在前面。

## 3. 盒子 `boxes`

数组项是单个盒子，或带 `cells` 的 strip。

### 3.1 单个盒子

`at` 是锚定位置；`pivot`（默认 `'center'`）指定盒子的哪个点落在 `at` 上。`at` 可为 `[x, y]`（绝对坐标）或锚点字符串（可引用其他盒子，声明顺序无关）。

| 字段                                          | 默认            | 说明                                                                           |
| --------------------------------------------- | --------------- | ------------------------------------------------------------------------------ |
| `at`                                          | 必填            | `[x, y]` 或锚点字符串；配合 `pivot` 定位                                       |
| `pivot`                                       | `'center'`      | 盒子的哪个点落在 `at` 上，见下                                                 |
| `id`                                          | 无              | 登记后可被锚点引用，须匹配 `[A-Za-z_][\w-]*`                                   |
| `w`, `h`                                      | 预设值          | 尺寸                                                                           |
| `label`                                       | 无              | 文字，`\n` 或 `<br>` 换行，空行保留                                            |
| `kind`                                        | `'box'`         | 预设名，见第 6 节                                                              |
| `shape`                                       | 矩形            | 形状函数 `(rect) => path 数据`，如 `trapezoid(24)`；设置后 `rx` 不生效，见 6.2 |
| `rx` `fill` `stroke` `strokeWidth`            | 预设值          | 圆角、填充、描边、描边宽                                                       |
| `textColor` `fontSize` `font` `bold` `italic` | 来自 `defaults` | 文字样式                                                                       |

`pivot` 取值：`'center'`（默认）`'top'` `'bottom'` `'left'` `'right'` `'top-left'`。
例：`{ at: 'pc.bottom', pivot: 'top', ... }` 把盒子顶边中点钉在 `pc` 的下边上；
`{ at: 'a.right@30,0', pivot: 'left', ... }` 把盒子左边钉在 `a` 右侧 30px 处。

### 3.2 strip（连续单元格）

内存布局、表格、缓存行。`at` 默认对齐**左上角**（`pivot` 默认 `'top-left'`）；`id` 可选，登记整体包围盒。

| 字段         | 默认  | 说明                                                                                                                    |
| ------------ | ----- | ----------------------------------------------------------------------------------------------------------------------- |
| `at`         | 必填  | `[x, y]` 或锚点字符串（默认对齐左上角，`pivot` 可改）                                                                   |
| `pivot`      | `'top-left'` | 同上                                                                                                                     |
| `id`         | 无    | 整条 strip 的锚点 id（单元格另有各自 id）                                                                               |
| `dir`        | `'v'` | 排列方向：`'v'` 自上而下，`'h'` 自左而右                                                                                |
| `cross`      | 必填  | 垂直于排列方向的尺寸（`'v'` 为宽，`'h'` 为高）                                                                          |
| `gap`        | `0`   | 单元格间隔                                                                                                              |
| `cells`      | 必填  | 单元格数组                                                                                                              |
| 盒子样式字段 | —     | `kind` `shape` `rx` `fill` `stroke` `strokeWidth` `textColor` `fontSize` `font` `bold` `italic`，作为所有单元格的默认值 |

单元格字段：

| 字段         | 说明                                    |
| ------------ | --------------------------------------- |
| `size`       | 必填，沿排列方向的长度                  |
| `id`         | 同上，可被锚点引用                      |
| `label`      | 单元格文字                              |
| `divide`     | 等分为 n 格，用细线分隔                 |
| `parts`      | 等分后每格的文字数组（长度 ≤ `divide`） |
| 盒子样式字段 | 覆盖 strip 的同名设置                   |

strip 单元格默认直角（`rx: 0`）。

## 4. 连线 `edges` / `paths` / `braces`

### 4.1 `edges`（折线，可带箭头）

| 字段          | 默认                 | 说明                                                                 |
| ------------- | -------------------- | -------------------------------------------------------------------- |
| `points`      | 必填                 | ≥ 2 个点；每个点是 `[x, y]` 或锚点字符串，可混用                     |
| `color`       | `defaults.lineColor` | 颜色                                                                 |
| `strokeWidth` | `2`                  | 线宽；箭头尺寸随线宽缩放（长 3×，半宽 1.25×）                        |
| `dash`        | 实线                 | 数字 = 线段与间隔等长（px）；`[a, b]` = 线段 a、间隔 b               |
| `arrow`       | `'end'`              | `'end'` `'start'` `'both'` `'none'` `'each'`（每个线段末端都有箭头） |

箭头尖端落在给定端点上，线在箭头底边处结束。

### 4.2 `paths`（原样 SVG path，无自动箭头）

| 字段                         | 默认       | 说明          |
| ---------------------------- | ---------- | ------------- |
| `d`                          | 必填       | SVG path 数据 |
| `color` `strokeWidth` `dash` | 同 `edges` |               |

### 4.3 `braces`（大括号）

| 字段                                          | 默认                  | 说明                                                                             |
| --------------------------------------------- | --------------------- | -------------------------------------------------------------------------------- |
| `from`, `to`                                  | 必填                  | 两端，坐标或锚点                                                                 |
| `side`                                        | `'auto'`              | `'top'` `'bottom'` `'left'` `'right'` `'auto'`；auto：水平括号朝下，竖直括号朝右 |
| `color`                                       | `defaults.braceColor` | 颜色                                                                             |
| `strokeWidth`                                 | `2.5`                 | 线宽                                                                             |
| `dash`                                        | 实线                  | 同 `edges`                                                                       |
| `label`                                       | 无                    | 文字，换行规则同盒子                                                             |
| `textColor` `fontSize` `font` `bold` `italic` | 来自 `defaults`       | 文字样式                                                                         |

## 5. 圆点与文字

### 5.1 `dots`

| 字段    | 默认                 | 说明                                                                               |
| ------- | -------------------- | ---------------------------------------------------------------------------------- |
| `at`    | 必填                 | 圆心（有 `grid` 时为第一个点）；`[x, y]` 或锚点字符串                              |
| `id`    | 无                   | 登记为点锚，可被引用为 `'id.center'`                                               |
| `r`     | `5`                  | 半径                                                                               |
| `color` | `defaults.lineColor` | 颜色                                                                               |
| `grid`  | 无                   | `{ cols, rows, dx, dy }`，展开为点阵：第 (i, j) 个点在 `(at.x + i·dx, at.y + j·dy)` |

省略号：`{ at: [420, 515], r: 3, grid: { cols: 1, rows: 3, dx: 0, dy: 15 } }`。

### 5.2 `texts`

| 字段                              | 默认                 | 说明                                                                     |
| --------------------------------- | -------------------- | ------------------------------------------------------------------------ |
| `at`                              | 必填                 | **文字块的视觉中心**（多行整体垂直居中）；`[x, y]` 或锚点字符串         |
| `text`                            | 必填                 | 文字：字符串，或 `Span[]` 富文本（见 5.3）；`\n`/`<br>` 换行，空行保留   |
| `align`                           | `'middle'`           | `at` 的水平含义：`'start'` 左对齐 / `'middle'` 居中 / `'end'` 右对齐     |
| `id`                              | 无                   | 登记为点锚，可被引用为 `'id.center'`（其他 side 无字体度量，编译期报错） |
| `textColor`                       | `defaults.textColor` | 颜色                                                                     |
| `fontSize` `font` `bold` `italic` | 来自 `defaults`      | `bold`/`italic` 作用于整段文字；部分文字加粗/变色用 Span（见 5.3）       |

### 5.3 Span（部分样式的富文本）

`texts.text` 与各处 `label`（盒子、单元格、大括号）都接受数组形式，每个元素是字符串或片段对象：

```mdx
<Diagram ... texts={[
  { at: 'pt.center@0,40', text: ['2', { t: 'k', sup: true }, ' 个页面，指针 ', { t: 'PTBR', bold: true, textColor: 'blue' }] },
]} />
```

| 片段字段          | 说明                                              |
| ----------------- | ------------------------------------------------- |
| `t`               | 必填；可含 `\n` 或 `<br>` 换行                    |
| `bold` `italic`   | 缺省继承整段样式                                  |
| `font` `fontSize` | 同上；命名字体见 8.2                              |
| `color`           | 片段颜色（整段颜色的字段名是 `textColor`，不同）  |
| `sub` `sup`       | 下标 / 上标：字号 ×0.75，基线偏移 +0.18em / −0.35em |

规则：数组元素是**行内序列**（依次拼接，`\n`/`<br>` 处换行）；相邻同样式的片段自动合并；不做字符串行内标记解析（`**`、`~` 等按原样输出）。盒子/大括号的 `label` 是语法糖（中心定位 + 段落样式），同样接受 Span 数组。

### 5.4 文字规则

文字规则（盒子、大括号、`texts` 通用）：行高 = `round(fontSize × 1.2)`；整块以给定点为中心，再整体下移 `0.35 × fontSize` 做视觉居中（`tokens.TEXT_CENTER_EM`）。水平大括号的文字不做这个下移。渲染上，无富文本的行输出纯 `<tspan>`（与旧产物结构一致）；富文本行逐 run 输出嵌套 `<tspan>`，`dy` 的累积复位在管线内处理。

## 6. 预设与 kind

### 6.1 预设

| 内置 kind     | 默认尺寸                 | 说明                                     |
| ------------- | ------------------------ | ---------------------------------------- |
| `box`（默认） | 88×40，`rx` 8            | 中性灰描边，背景色填充                   |
| `reg`         | 80×36，`rx` 4            | 蓝色系（色相 250），寄存器               |
| `op`          | 88×36，`rx` 10，线宽 2.5 | 紫色系（色相 295），运算节点             |
| `alu`         | 120×70                   | 等腰梯形，宽边（上）输入，窄边（下）输出 |
| `db`          | 90×80                    | 圆柱（数据库图标）                       |

自定义（只在本图有效）：

```mdx
<Diagram presets={{ mem: { stroke: 'violet', fontSize: 18 } }}
  boxes={[{ at: [100, 50], kind: 'mem', label: '栈' }]} ... />
```

层叠顺序（低 → 高）：`BOX_BASE` ← strip 基底（直角）← 预设 ← 元素自身样式。
预设字段同盒子样式，另可含 `w`、`h`。新增全站内置预设：在 `tokens.ts` 的 `BOX_PRESETS` 加一项即可。

### 6.2 形状 `shape`

形状 = 包围盒到闭合 path 数据的函数，框架不认识任何具体形状。

| 内置形状（`shapes.ts`）              | 参数                                                                                                               | 说明     |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------ | -------- |
| `trapezoid(inset, short = 'bottom')` | `inset`：窄边两端各内缩的 px，须 `0 ≤ inset < 该边长/2`；`short`：窄边所在侧 `'top'` `'bottom'` `'left'` `'right'` | 等腰梯形 |
| `cylinder(ry = 10)`                  | `ry`：顶/底椭圆的纵向半径，须 `2·ry ≤ 高度`                                                                        | 圆柱     |

用法：

```mdx
import { trapezoid } from "../components/diagram/shapes";

<Diagram ... boxes={[
  { id: 'alu', kind: 'alu', at: [300, 200], label: 'ALU' },             // 内置预设
  { at: [100, 200], shape: trapezoid(10, 'right'), w: 80, h: 60 },     // 临时形状
]} />
```

规则：

- 填充与描边沿用盒子的 `fill`、`stroke`、`strokeWidth`；文字居中于包围盒。
- **锚点始终基于包围盒，不感知形状。** 梯形和圆柱的上、下边中点恰好在轮廓上；带偏移时（`'alu.top@-30'`）须保证落在轮廓范围内（梯形窄边的半长为 `w/2 − inset`）。梯形的 `left`/`right` 落在包围盒边上，不在斜边上。
- 新增形状：在 `shapes.ts` 写一个返回 `(rect) => path 数据` 的函数。须是闭合路径；多个子路径时绕向要一致，否则 `nonzero` 填充会留洞（圆柱就是这样处理的）。自交图形（如五角星）默认会填上中心，需要镂空时目前没有开关（按需再加）。
- 函数只能在未水合的组件上传递，因此不要给 `Diagram` 加 `client:*`。

## 7. 整图默认值 `defaults`

| 字段            | 默认           | 作用对象               |
| --------------- | -------------- | ---------------------- |
| `font`          | `'mono'`       | 所有文字               |
| `fontSize`      | `13`           | 所有文字               |
| `bold` `italic` | `false`        | 所有文字               |
| `textColor`     | 主题文字色     | 所有文字               |
| `lineColor`     | 主题文字色     | `edges` `paths` `dots` |
| `braceColor`    | 同 `lineColor` | `braces`               |

## 8. 颜色、字体、锚点

### 8.1 Paint（颜色）

三种写法，所有颜色字段通用：

| 写法          | 例                                                                   |
| ------------- | -------------------------------------------------------------------- |
| 命名色        | `'blue'`                                                             |
| 任意 CSS 颜色 | `'oklch(0.52 0.55 266)'`、`'#cce5ff'`、`'oklch(0.30 0.8 225 / .25)'` |
| 明暗双主题    | `{ light: '#cce5ff', dark: '#1a3a5c' }`（两侧也可写命名色）          |

命名色：`wb`（浅色近黑、深色近白）、`text`（主题文字色）、`pink` `amber` `orange` `lime` `green` `cyan` `teal` `indigo` `blue` `violet` `purple` `rose`（与旧常量同值）。

### 8.2 字体

`font` 可写命名字体 `'mono'`（默认）`'sans'` `'serif'` `'math'`，或任意 CSS `font-family` 字符串。

### 8.3 锚点

写法：`'id.side'`、`'id.side@n'`、`'id.side@dx,dy'`，或 `'x-part;y-part'`。`side` ∈ `top` `bottom` `left` `right` `center`。

| 偏移写法           | 含义                                                          |
| ------------------ | ------------------------------------------------------------- |
| `@n`（单个数）     | 沿该边方向移动：top/bottom 为 x，left/right 为 y，center 为 x |
| `@dx,dy`（两个数） | 屏幕坐标系下的偏移，x 向右为正、y 向下为正，四个方向都能移    |
| `x-part;y-part`    | x 取左侧部分的 x，y 取右侧部分的 y；每部分可为锚点或绝对数字 |

| 例                  | 含义                                 |
| ------------------- | ------------------------------------ |
| `'mul1.top'`        | 盒子 `mul1` 上边中点                 |
| `'mul1.top@-25'`    | 上边中点向左 25px                    |
| `'mul1.top@-25,-8'` | 上边中点向左 25px、再向上（外）8px   |
| `'mul1.bottom@0,6'` | 下边中点向下（外）6px，留出间隙      |
| `'mul1.right@7,0'`  | 右边中点向右（外）7px                |
| `'c0.right'`        | strip 中 `id: 'c0'` 的单元格右边中点 |
| `'id1.top@1,9;id2.left'` | 取 `id1.top@1,9` 的 x 与 `id2.left` 的 y |
| `'120;id2.left'`    | x 为绝对坐标 120，y 取 `id2.left` 的 y |
| `'id1.top;80'`      | x 取 `id1.top` 的 x，y 为绝对坐标 80 |

可用于 `edges.points`、`braces.from/to`，以及所有图元的 `at`（节点、strip、文字、圆点）。

**可引用的 id**：盒子（含 strip 的单元格）、整条 strip（`id` 登记整体包围盒）、文字与圆点（`id` 登记为**点**，只允许引用 `.center`，其他 side 无字体度量会静默出错，编译期报错），以及内置原点 **`origin`**（画布中心点，无需定义；`'origin.center@-200,-150'` 让第一张盒子也能相对定位）。`origin` 是保留名，自定义同名 id 会报错。

`at` 的解析是递归的：引用未定位的盒子时先解析它，因此**声明顺序无关**；循环引用报错并输出完整链路（如 `a → b → c → a`）。组合写法恰有一个分号，且两侧均非空；裸数字是单个绝对坐标分量。id 未定义或写法非法（如 `@1,2,3`、`@,5`、`a.top;`）时构建期报错。

## 9. 编写体验

### 9.1 复杂图移到 `.ts` 文件

图的 props 很长（如整页硬件结构图）时，把 spec 移到文章目录下的 `diagrams.ts`，MDX 里展开引用：

```mdx
---
import Diagram from '@/components/custom/diagram/Diagram.astro';
import { seqFig } from './diagrams';
---

<Diagram {...seqFig} caption="..." />
```

```ts
// src/content/posts/<文章>/diagrams.ts
import type { DiagramSpec } from '@/components/custom/diagram/types';

export const seqFig: DiagramSpec = { width: 970, height: 1020, defaults: {...}, ... };
```

好处：编辑器补全与 tsc 类型检查（MDX 的 props 没有类型检查，拼错字段只能靠 validate.ts 构建期报错）；辅助函数（边样式、坐标生成）有了明确的归属。content loader 只匹配 `**/*.{md,mdx}`，`.ts` 不会被误收录为文章；文章挪进目录（`index.mdx`）不影响 slug。示范：`src/content/posts/处理器结构体系/`。注意 `type-check` 脚本开了 `isolatedDeclarations`，导出的 spec 需要显式的 `: DiagramSpec` 注解。

### 9.2 `debug` 开关

手写图时给 `<Diagram debug ...>` 叠加：20px 坐标网格、所有已登记 id 的包围盒（品红虚线）与锚点标注。在 compile 期注入 Scene 项，关闭时零成本，不影响产物结构之外的正确性。

## 10. 文件结构与扩展点

| 文件            | 职责                                              | 依赖           |
| --------------- | ------------------------------------------------- | -------------- |
| `types.ts`      | Spec / Scene 类型                                 | 无             |
| `tokens.ts`     | 色板、字体、默认值、内置预设                      | types, shapes  |
| `theme.ts`      | 颜色/字体解析，CSS 变量约定                       | tokens         |
| `style.ts`      | 默认值与预设层叠，所有 `?? 默认值` 只在这里       | theme, tokens  |
| `validate.ts`   | 字段白名单校验与迁移提示                          | types          |
| `shapes.ts`     | 形状工厂（梯形、圆柱…），只依赖类型               | types          |
| `text.ts`       | 文字管线：Span → 行/run 布局、dy 累积复位         | tokens, theme, types |
| `geometry.ts`   | 纯几何：箭头、大括号、锚点、pivot 落位、strip     | tokens         |
| `registry.ts`   | 锚点登记表：惰性条目、递归解析、环检测            | geometry, types |
| `compile.ts`    | Spec → Scene（校验 → 样式 → 锚点登记/递归解析 → 绘制顺序 → debug 叠加层） | 以上全部       |
| `theme.css`     | 明暗主题的唯一实现                                | 无             |
| `Diagram.astro` | 渲染层：遍历与格式化 `scene.items`                | compile, theme |

| 想改的东西                | 改哪里                                                                                                                                       |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| 色板、字体、默认字号/线宽 | `tokens.ts`                                                                                                                                  |
| 新增全站内置预设          | `tokens.ts` 的 `BOX_PRESETS`                                                                                                                 |
| 新增形状                  | `shapes.ts` 加一个函数，在预设或 MDX 里引用；框架代码不用动                                                                                  |
| 文字垂直居中的松紧        | `tokens.ts` 的 `TEXT_CENTER_EM`                                                                                                              |
| 明暗切换的判定方式        | `theme.css`（`html.dark` 选择器）                                                                                                            |
| 新增图元类型              | `types.ts`（Spec 字段）→ `validate.ts`（白名单）→ `compile.ts`（产出 Scene 项）；若是全新的 Scene 项种类，再加 `Diagram.astro` 的一个 `case` |

### 10.1 图内公式的决定（已搁置）

曾实验构建期 MathJax 渲染图内公式，结论：`\text{中文}` 按 1em/字固定步进（无字体度量，会错位），KaTeX + foreignObject 的 Safari 行为无法本地验证——**搁置，不接入**。现有图的公式类需求（下标 `date[n-1]`、幂 `2^k`）用 Span 的 `sub`/`sup` 覆盖。完整记录在 git 历史的 `scripts/diagram-math-spike.md`（提交 `5468e6ef` 附近）。
