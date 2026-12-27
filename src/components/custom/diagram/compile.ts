// ─────────────────────────────────────────────────────────────
// compile.ts —— DiagramSpec → Scene（纯函数，无副作用）
//   流程：校验 → 样式解析(style.ts) → 锚点登记（递归解析，at 可引用任意已登记 id）
//   → 按绘制顺序产出图元 → debug 叠加层（可选）
//   渲染层（Diagram.astro）只做遍历与格式化，不做任何几何、布局或默认值决策。
// ─────────────────────────────────────────────────────────────
import {
  braceLabelPos,
  bracePath,
  buildEdge,
  checkPivot,
  dashArray,
  expandDots,
  layoutStrip,
  placeRect,
  pointsAttr,
  polylinePath,
  stripSize,
} from './geometry';
import { createRegistry } from './registry';
import { createStyle, type ResolvedBox, type ResolvedText } from './style';
import { checkAlign, layoutSpans } from './text';
import { fontOf, themed } from './theme';
import {
  BG,
  BRACE_STROKE,
  DEBUG_ANCHOR,
  DEBUG_GRID,
  DEFAULT_FONT,
  DOT_R,
  EDGE_STROKE,
  STRIP_BASE,
  TEXT_CENTER_EM,
} from './tokens';
import type {
  DiagramSpec,
  NodeSpec,
  Place,
  Pt,
  Rect,
  Scene,
  SceneItem,
  SceneText,
  Span,
  StripSpec,
} from './types';
import { checkSpec } from './validate';

/** 一个已定位、已定样式的盒子（节点，或 strip 中的一个单元格） */
interface BoxPart {
  id?: string;
  where: string;
  rect: Rect;
  style: ResolvedBox;
  dividers: [Pt, Pt][];
  labels: { cx: number; cy: number; text: string | Span[] }[];
}

export function compile(spec: DiagramSpec): Scene {
  const name = `Diagram "${spec.label ?? '未命名'}"`;
  checkSpec(spec, name);
  if (!(spec.width > 0) || !(spec.height > 0)) throw new Error(`${name}: width/height 必须是正数`);

  const st = createStyle(spec);
  const reg = createRegistry(name);
  const place = (p: Place, where: string) => reg.place(p, where);

  /** 登记用户 id；内置 id（origin）被占用时给出明确提示 */
  const registerId: typeof reg.register = (id, where, make) => {
    if (id === 'origin') {
      throw new Error(`${where}: id "origin" 是内置原点（画布中心点），请换一个名字`);
    }
    reg.register(id, where, make);
  };

  // ───────── 0. 内置原点：画布中心（点锚，仅 .center 可引用） ─────────
  //   让第一张盒子也能用锚点写法相对定位，如 at: 'origin.center@-200,-150'。
  reg.register('origin', `${name} origin`, () => ({ pt: [spec.width / 2, spec.height / 2] }));

  // 节点 rect：at（可锚点）+ 尺寸 + pivot（默认 'center'）
  const nodeRect = (b: NodeSpec, where: string): Rect => {
    const style = st.box(where, {}, b);
    const w = b.w ?? style.w;
    const h = b.h ?? style.h;
    const pivot = b.pivot ?? 'center';
    checkPivot(pivot, `${where}.pivot`);
    return placeRect(place(b.at, `${where}.at`), w, h, pivot);
  };

  /** strip 布局：at（可锚点）+ pivot（默认 'top-left'）→ 左上角 → 单元格布局；bbox 为整体包围盒 */
  const stripLayoutAt = (b: StripSpec, where: string) => {
    const pivot = b.pivot ?? 'top-left';
    checkPivot(pivot, `${where}.pivot`);
    const { w, h } = stripSize(b);
    const tl = placeRect(place(b.at, `${where}.at`), w, h, pivot);
    return { tl, layouts: layoutStrip(b, tl.x, tl.y), bbox: { ...tl, w, h } };
  };

  // 登记顺序与引用无关：先全部登记，之后按需递归解析。
  (spec.boxes ?? []).forEach((b, i) => {
    const where = `${name} boxes[${i}]`;
    if ('cells' in b) {
      b.cells.forEach((cell, j) => {
        registerId(cell.id, `${where}.cells[${j}]`, () => ({
          rect: stripLayoutAt(b, where).layouts[j].rect,
        }));
      });
      registerId(b.id, where, () => {
        // 单元格条目由各自的 make 计算（纯函数，重复计算无副作用）；strip 整体只需 bbox
        const { bbox } = stripLayoutAt(b, where);
        return { rect: bbox };
      });
    } else {
      registerId(b.id, where, () => ({ rect: nodeRect(b, where) }));
    }
  });
  (spec.texts ?? []).forEach((t, i) => {
    registerId(t.id, `${name} texts[${i}]`, () => ({
      pt: place(t.at, `${name} texts[${i}].at`),
    }));
  });
  (spec.dots ?? []).forEach((d, i) => {
    registerId(d.id, `${name} dots[${i}]`, () => ({
      pt: place(d.at, `${name} dots[${i}].at`),
    }));
  });

  // ───────── 2. 盒子展开：每个节点/单元格 → 一个 BoxPart ─────────
  const expand = (b: NodeSpec | StripSpec, where: string): BoxPart[] => {
    if ('cells' in b) {
      return stripLayoutAt(b, where).layouts.map(({ cell, rect, dividers, labels }, i) => ({
        id: cell.id,
        where: `${where}.cells[${i}]`,
        rect,
        style: st.box(`${where}.cells[${i}]`, STRIP_BASE, b, cell),
        dividers,
        labels,
      }));
    }
    const style = st.box(where, {}, b);
    const rect = nodeRect(b, where);
    const label = b.label
      ? [{ cx: rect.x + rect.w / 2, cy: rect.y + rect.h / 2, text: b.label }]
      : [];
    return [{ id: b.id, where, rect, style, dividers: [], labels: label }];
  };
  const parts = (spec.boxes ?? []).flatMap((b, i) => expand(b, `${name} boxes[${i}]`));

  // ───────── 3. 按绘制顺序产出图元 ─────────
  const items: SceneItem[] = [];

  /** 统一文字管线：盒子 label / 大括号 label / texts 都走 layoutSpans（text.ts） */
  const label = (
    x: number,
    y: number,
    text: string | Span[] | undefined,
    t: ResolvedText,
    anchor: SceneText['anchor'] = 'middle',
    dyEm = 0,
  ) => {
    if (text === undefined) return;
    const lines = layoutSpans(text, t, y, dyEm);
    if (lines.length)
      items.push({
        kind: 'text',
        x,
        anchor,
        lines,
        fontSize: t.fontSize,
        font: t.font,
        bold: t.bold,
        italic: t.italic,
        fill: t.fill,
      });
  };

  for (const { where, rect, style, dividers, labels } of parts) {
    if (style.shape) {
      const d = style.shape(rect);
      if (typeof d !== 'string') throw new Error(`${where}: shape 须返回 path 字符串`);
      items.push({
        kind: 'path',
        d,
        fill: style.fill,
        stroke: style.stroke,
        strokeWidth: style.strokeWidth,
      });
    } else {
      items.push({
        kind: 'rect',
        ...rect,
        rx: style.rx,
        fill: style.fill,
        stroke: style.stroke,
        strokeWidth: style.strokeWidth,
      });
    }
    for (const [a, b] of dividers)
      items.push({
        kind: 'path',
        d: polylinePath([a, b]),
        stroke: style.stroke,
        strokeWidth: style.strokeWidth,
      });
    for (const l of labels) label(l.cx, l.cy, l.text, style.text, 'middle', TEXT_CENTER_EM);
  }

  (spec.edges ?? []).forEach((e, i) => {
    if (e.points.length < 2) throw new Error(`${name} edges[${i}]: points 至少需要 2 个点`);
    const pts = e.points.map((p, j) => place(p, `edges[${i}].points[${j}]`));
    const sw = e.strokeWidth ?? EDGE_STROKE;
    const color = st.line(e.color);
    const { strokes, heads } = buildEdge(pts, e.arrow ?? 'end', sw);
    for (const s of strokes)
      items.push({
        kind: 'path',
        d: polylinePath(s),
        stroke: color,
        strokeWidth: sw,
        dash: dashArray(e.dash),
      });
    for (const h of heads) items.push({ kind: 'polygon', points: pointsAttr(h), fill: color });
  });

  for (const p of spec.paths ?? []) {
    items.push({
      kind: 'path',
      d: p.d,
      stroke: st.line(p.color),
      strokeWidth: p.strokeWidth ?? EDGE_STROKE,
      dash: dashArray(p.dash),
    });
  }

  (spec.braces ?? []).forEach((b, i) => {
    const line = {
      from: place(b.from, `braces[${i}].from`),
      to: place(b.to, `braces[${i}].to`),
      side: b.side ?? ('auto' as const),
    };
    items.push({
      kind: 'path',
      d: bracePath(line),
      stroke: st.brace(b.color),
      strokeWidth: b.strokeWidth ?? BRACE_STROKE,
      dash: dashArray(b.dash),
      round: true,
    });
    const pos = braceLabelPos(line);
    label(pos.x, pos.y, b.label, st.text(b), pos.anchor, pos.dyEm);
  });

  for (const dot of spec.dots ?? []) {
    const fill = st.line(dot.color);
    const [px, py] = place(dot.at, 'dots.at');
    for (const [cx, cy] of expandDots(dot, px, py))
      items.push({ kind: 'circle', cx, cy, r: dot.r ?? DOT_R, fill });
  }

  for (const t of spec.texts ?? []) {
    const [px, py] = place(t.at, 'texts.at');
    const anchor = t.align ?? 'middle';
    checkAlign(anchor, 'texts.align');
    label(px, py, t.text, st.text(t), anchor, TEXT_CENTER_EM);
  }

  // ───────── 4. debug 叠加层：网格 + 包围盒 + 锚点 id（仅调试用，不影响正常图元） ─────────
  if (spec.debug) {
    reg.resolveAll();
    const step = 20;
    const grid: string[] = [];
    for (let x = step; x < spec.width; x += step) grid.push(`M ${x} 0 V ${spec.height}`);
    for (let y = step; y < spec.height; y += step) grid.push(`M 0 ${y} H ${spec.width}`);
    if (grid.length)
      items.push({
        kind: 'path',
        d: grid.join(' '),
        stroke: DEBUG_GRID,
        strokeWidth: 1,
        dash: dashArray([2, 4]),
      });
    const dbg: ResolvedText = {
      fontSize: 10,
      font: fontOf(DEFAULT_FONT),
      bold: true,
      italic: false,
      fill: DEBUG_ANCHOR,
    };
    for (const [id, entry] of reg.resolved()) {
      if ('rect' in entry) {
        const r = entry.rect;
        items.push({
          kind: 'path',
          d: polylinePath([
            [r.x, r.y],
            [r.x + r.w, r.y],
            [r.x + r.w, r.y + r.h],
            [r.x, r.y + r.h],
            [r.x, r.y],
          ]),
          stroke: DEBUG_ANCHOR,
          strokeWidth: 1,
          dash: dashArray([4, 3]),
        });
        label(r.x, r.y - 2, id, dbg, 'start');
      } else {
        items.push({
          kind: 'circle',
          cx: entry.pt[0],
          cy: entry.pt[1],
          r: 2.5,
          fill: DEBUG_ANCHOR,
        });
        label(entry.pt[0] + 4, entry.pt[1] - 4, id, dbg, 'start');
      }
    }
  }

  return {
    width: spec.width,
    height: spec.height,
    label: spec.label ?? '示意图',
    bg: themed(spec.bg, BG),
    items,
  };
}
