# Diagram 重构计划（v3）

> 代码基准：`8cf1be0`。语料：6 篇 MDX，34 张图。
> 两个破坏性 PR（P1 定位、P2 文字），各自与全量 MDX 迁移同 PR 合入。数学先实验后决定。

## 实施状态（2026-12-27）

| 阶段 | 状态 | 提交 |
| --- | --- | --- |
| P0 基线与工具 | ✅ 完成 | `040527ba`（基线脚本+34 图快照、debug 叠加层、vitest 26 测试） |
| P1 定位体系 | ✅ 完成（破坏性） | `82522e9a`（at/pivot、删 x/y、注册表递归解析、6 篇全量迁移，基线 diff=0） |
| P1.5 相对化 | 🔶 批次 1 完成（无破坏） | `d1472faa`（虚拟内存篇 4 图锚点化）；其余 4 篇按文章分批，处理器篇 11 图单独立项 |
| P2 文字统一与 Span | ✅ 完成（破坏性） | `7fe62e0a`（TextSpec/align/Span、color→textColor 11 处、text.ts 管线，基线 diff=0） |
| P3 数学实验 | ⛔ 搁置（spike 结论） | `5468e6ef`（scripts/diagram-math-spike.*：MathJax 中文 1em 步进实锤，Safari 门槛无法本地验证） |
| P4 收尾 | ✅ 完成 | registry.ts 拆分、处理器篇 .ts 化示范（index.mdx 1631→1278 行）、README §9 |

回归门控全程启用：每个提交后 34 张图 SVG 产物与 P0 基线规范化后逐字节一致。

## 0. 原则

- **零客户端 JS**，一切计算在构建期。
- **破坏性变更与内容迁移同 PR**。`validate.ts` 白名单一改，旧写法的文章就会构建失败。
- **产物 SVG 对比是回归门控**。API 迁移与相对化都要求差异为 0；视觉变化只出现在声明过的 feature commit 里。
- **用现有语法解决的事不新增写法**。连线仍是 `points` 数组，拐点用 `x;y` 复合锚点。
- **锚点的目的**：少算坐标，并且移动盒子时少改代码。
- 每个破坏性 PR 同时更新 README 中受影响的章节。

## 1. P0：基线与工具（无破坏）

### 1.1 语料基线
- 用 `pnpm astro build` 构建，从 `dist` 抽取全部 `<figure class="dfd">`，存到 `scripts/diagram-baselines/<slug>/<n>.svg`。
- 规范化：属性排序、空白折叠、**数值统一保留 3 位小数**。渲染层目前不对 `rect`、`circle`、`text` 的坐标取整，锚点运算可能带来 `93.70000000000002` 这类浮点噪声。
- 对比脚本：重建、抽取、对比，输出有差异的图。

### 1.2 `debug` 开关
- `DiagramSpec.debug?: boolean`。
- 叠加坐标网格（20px）、已登记的包围盒、锚点 id。
- 在 compile 阶段追加 Scene 项，渲染层不改；关闭时无额外输出。

### 1.3 单测
- 引入 vitest，覆盖锚点解析、edge/brace 几何、`validate.ts`。
- 单测是辅助护栏，主门控是 1.1。

## 2. P1：定位体系（破坏性，同 PR 迁移）

### 2.1 `at` 与 `pivot`

| 图元 | 旧字段 | 新字段 | `pivot` |
| --- | --- | --- | --- |
| 节点 | `x, y`（中心） | `at` | 可选，默认 `'center'` |
| strip | `x, y`（左上） | `at` | 可选，默认 `'top-left'` |
| 文字 | `x, y` | `at` | 不提供 |
| 圆点 | `x, y`（圆心；有 `grid` 时为首点） | `at` | 不提供 |

```ts
type Side = 'top' | 'bottom' | 'left' | 'right' | 'center';
type Pivot = Side | 'top-left';  // 新图元的哪个点落在 at 上
```

- `at: Place`，即 `[x, y]` 或锚点字符串。绝对坐标仍然合法。
- 删除 `x/y`，`LEGACY` 表提示改用 `at: [x, y]`。
- `paths.d` 保持原始 SVG path。

### 2.2 锚点注册与解析
- strip 增加 `id`，登记整体包围盒；cell `id` 不变。
- 圆点 `id` 登记为一个点。
- 文字 `id` **只允许引用 `.center`**，引用其他边时编译期报错。构建期没有字体度量。
- 递归解析加访问标记，`at` 引用不依赖数组顺序。复合锚点的两部分都算依赖。
- 循环引用报错时输出完整链路，如 `a → b → c → a`。

### 2.3 内容迁移
- `x: A, y: B` 改为 `at: [A, B]`，数值原样保留。
- 覆盖 `.map`、展开语法和 `export const` 里构造图元的辅助函数。
- 不改纯数据数组（如 `hierarchyTiers`），只改消费它们的地方。

### 2.4 验收
`pnpm check`、`pnpm type-check`、`pnpm build`、基线差异为 0、`pnpm dev` 目检（含窄屏，PR 附截图）。

## 3. P1.5：相对化（无破坏，独立 PR）

### 3.1 规则
- 端点和拐点只要依附某个盒子，就写成锚点。
- 盒子之间尽量相对摆放，每张图只保留少数绝对定位的根元素。
- 偏移量只表达间距。注意 `left`/`right` 上的单个偏移改的是 y，水平偏移要写 `@dx,0`。
- 没有合适参照物时保留绝对坐标，不强行锚定到无关的盒子上。

### 3.2 写法示例（虚拟内存的地址翻译图）

```js
edges={[
  { points: ['pt.bottom', 'pt.bottom;r0.top', 'r0.left;r0.top'], color: 'pink' },
  { points: [
      'vpn.left',
      'r1.left@-35,0;vpn.left',
      'r1.left@-35,0;r1.left',
      'r1.left',
    ], color: 'teal' },
  { points: ['r3.bottom@-100,0', 'r0.top@-100,0'], color: 'amber', arrow: 'none' },
  { points: ['ppn.top@40;r1.center', 'ppn.top@40'], color: 'lime' },
  { points: ['vpo.bottom@15', 'ppo.top@15'], color: 'lime' },
]}
dots={[{ at: 'ppn.top@40;r1.center', r: 4, color: 'lime' }]}
```

同一偏移被多条连线共用时，可在 MDX 里提成 JS 常量，框架不用改。

### 3.3 范围与验收
- 按文章分批提交，每批基线差异为 0。
- 处理器篇的 11 张图接近重新布局，单独立项。

## 4. P2：文字统一与 Span（破坏性，同 PR 迁移）

### 4.1 TextSpec 作为唯一文字原语

```ts
interface TextSpec extends TextStyle {
  at: Place;                          // 对齐点
  text: string | Span[];
  align?: 'start' | 'middle' | 'end'; // 默认 'middle'
  id?: string;                        // 仅 .center 可引用
}
```

- `align` 决定 `at` 的水平含义；垂直方向始终是视觉中心。
- 盒子和大括号的 `label` 保留为语法糖，走同一条文字管线，同样支持 Span。
- 大括号文字的自动定位不变。
- `TextSpec.color` 改为 `textColor`，同 PR 迁移语料。`dots.color`、`edges.color` 不变。

### 4.2 Span

```ts
type Span = string | {
  t: string;                 // 可含 \n 或 <br>
  bold?: boolean; italic?: boolean;
  font?: Font; fontSize?: number; color?: Paint;
  sub?: boolean; sup?: boolean;
};
```

- 只做数组形式，不解析字符串里的行内标记。
- `SceneText.lines` 改为 `{ runs: SceneRun[]; y }[]`，相邻同样式的 run 合并。
- 单 run 的行保持现有 SVG 结构，不额外嵌套 `<tspan>`。
- tspan 的 `dy` 会累积，上下标之后要显式复位，用单测覆盖。

### 4.3 验收
现有语料都是纯字符串，基线差异应为 0；Span 新能力用单测和目检验证。

## 5. P3：数学实验（不动主代码）

| 检查项 | MathJax `tex2svg`（构建期 SVG） | KaTeX + `foreignObject` |
| --- | --- | --- |
| `\text{中文}` 宽度与混排 | 可能回退到估算宽度 | HTML 排版，预期较好 |
| Safari 渲染与缩放 | 待测 | 主要风险点 |
| 暗色主题 | 预期可用 `currentColor` | 预期可用 CSS 变量 |
| 与正文公式观感 | 字形不同 | 一致 |
| id 冲突 | 需设 `fontCache: 'none'` 或另行处理 | 不涉及 |
| 构建耗时与产物体积 | 待测 | 待测 |

- 通过条件：中文宽度正确、Safari 与暗色正确、观感差异可接受。
- 通过后增加与 `text` 互斥的 `tex` 字段（`texts` 和 `label` 通用）。
- 都不通过则搁置。现有 34 张图不需要真公式。

## 6. P4：收尾（无破坏）

- README 通读整理。
- 拆分 `compile.ts`：`registry.ts`（注册与解析）、`text.ts`（文字管线）。
- 复杂图的 spec 移到 `.ts` 文件并用 `satisfies DiagramSpec`。内容 glob 只匹配 md/mdx；处理器篇设了 `slug: csapp4`，挪进目录不影响 URL。
- 按需：大图 panzoom（需客户端 JS，逐图开启）、`aria-label` 自动兜底。

## 7. 明确不做

| 项 | 理由 |
| --- | --- |
| `via` 正交走线 | 要在脑中模拟展开规则才知道拐点位置，还多一种写法；复合锚点更直观 |
| `polys` 多边形图元 | 金字塔用现有折线即可，语料无其他明确需求 |
| 曲线边、转角圆角 | 语料无需求 |
| 字符串行内标记 | `*p`、`~mask`、`x^y` 这类内容容易误解析 |
| 文字的边锚点 | 构建期没有字体度量 |
| `$...$` 行内混排语法 | 本轮数学只考虑独立的 `tex` 项 |
| layout helpers | 与锚点字符串功能重叠，增加写法 |
| 数学磁盘缓存 | 收益低 |

## 8. 风险

- 迁移遗漏辅助函数里的 `x/y`：靠 `validate.ts` 报错逐个清零。
- 相对化时偏移量的轴向写错：靠基线对比发现。
- Span 上下标的 `dy` 复位：单测覆盖。
- 数学两条路线都不达标：搁置，不影响其他阶段。
