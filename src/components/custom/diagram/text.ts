// ─────────────────────────────────────────────────────────────
// text.ts —— 文字管线：Spec 的 string | Span[] → 行/run 布局（纯函数）
//   行定位与 layoutText 完全一致；相邻同样式 run 合并；
//   sub/sup 折算成基线偏移，输出为相邻增量（tspan dy 是累积语义）。
// ─────────────────────────────────────────────────────────────
import { LINE_HEIGHT_RATIO } from './tokens';
import { fontOf, themed } from './theme';
import type { ResolvedText } from './style';
import type { SceneRun, Span, Themed } from './types';

const SUB_SUP_RATIO = 0.75; // sub/sup 的字号缩放
export const SUP_DY_EM = -0.35; // 上标基线位移（em，向上）
export const SUB_DY_EM = 0.18; // 下标基线位移（em，向下）
export const ALIGNS = ['start', 'middle', 'end'] as const;

/** 运行时校验 align 值（MDX 无类型检查） */
export function checkAlign(align: 'start' | 'middle' | 'end', where: string): void {
  if (!ALIGNS.includes(align)) {
    throw new Error(`${where}: 无效的 align "${String(align)}"；可用：${ALIGNS.join(', ')}`);
  }
}

interface ExpandedRun {
  text: string;
  font: string;
  fill: Themed;
  fontSize: number;
  bold: boolean;
  italic: boolean;
  dyAbs: number; // 相对行基线的绝对偏移（px）
}

function sameStyle(
  r: { font: string; fill: Themed; fontSize: number; bold: boolean; italic: boolean },
  e: ExpandedRun,
  dyAbs: number,
): boolean {
  return (
    r.font === e.font &&
    r.fontSize === e.fontSize &&
    r.bold === e.bold &&
    r.italic === e.italic &&
    r.fill.light === e.fill.light &&
    r.fill.dark === e.fill.dark &&
    dyAbs === e.dyAbs
  );
}

/**
 * Span（string 或数组）→ 行/run 布局。base 是段落样式（TextSpec/盒子样式层叠后的确定值）。
 * 行 y：整块以 y 为中心，行高 round(fontSize × 1.2)，空行占位不输出；
 * 字符串与 span.t 里的 \n、<br> 都换行。
 * 相邻同样式 run 合并；SceneRun.dy 输出为相邻增量（首 run 通常无 dy）。
 */
export function layoutSpans(text: string | Span[], base: ResolvedText, y: number, dyEm = 0): { runs: SceneRun[]; y: number }[] {
  const arr = typeof text === 'string' ? [text] : text;
  const seq: ExpandedRun[] = [];
  for (const s of arr) {
    if (typeof s === 'string') {
      seq.push({ text: s, font: base.font, fill: base.fill, fontSize: base.fontSize, bold: base.bold, italic: base.italic, dyAbs: 0 });
      continue;
    }
    const fontSize = s.fontSize ?? base.fontSize;
    const dyAbs = s.sup ? SUP_DY_EM * base.fontSize : s.sub ? SUB_DY_EM * base.fontSize : 0;
    seq.push({
      text: s.t,
      font: s.font === undefined ? base.font : fontOf(s.font),
      fill: s.color === undefined ? base.fill : themed(s.color, base.fill.light),
      fontSize: s.sub || s.sup ? fontSize * SUB_SUP_RATIO : fontSize,
      bold: s.bold ?? base.bold,
      italic: s.italic ?? base.italic,
      dyAbs,
    });
  }

  // 切行：run.text 内的 \n / <br> 换行
  const rawLines: ExpandedRun[][] = [[]];
  for (const run of seq) {
    const parts = run.text.replace(/<br\s*\/?>/gi, '\n').split('\n');
    parts.forEach((p, i) => {
      if (i > 0) rawLines.push([]);
      if (p !== '') rawLines.at(-1)!.push({ ...run, text: p });
    });
  }

  // 行定位 + 相邻同样式合并 + dy 增量
  const lh = Math.round(base.fontSize * LINE_HEIGHT_RATIO);
  const top = y - ((rawLines.length - 1) * lh) / 2 + dyEm * base.fontSize;
  return rawLines
    .map((runs, i) => {
      const merged: SceneRun[] = [];
      let prevDy = 0;
      let prevDyAbs = 0;
      for (const run of runs) {
        const last = merged.at(-1);
        if (last && sameStyle(last, run, prevDyAbs)) {
          last.text += run.text;
          continue;
        }
        merged.push({
          text: run.text,
          font: run.font,
          fill: run.fill,
          fontSize: run.fontSize,
          bold: run.bold,
          italic: run.italic,
          ...(run.dyAbs !== prevDy ? { dy: run.dyAbs - prevDy } : {}),
        });
        prevDy = run.dyAbs;
        prevDyAbs = run.dyAbs;
      }
      return { runs: merged, y: top + i * lh };
    })
    .filter((l) => l.runs.length > 0);
}
