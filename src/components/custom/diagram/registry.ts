// ─────────────────────────────────────────────────────────────
// registry.ts —— 锚点登记表：id → 矩形（盒子/单元格/strip 整体）或点（文字/圆点）
//   所有 id 先登记为惰性条目（make 现场计算），解析时递归下探依赖，
//   因此 at 引用与声明顺序无关；resolving/chain 用于检测循环引用并输出完整链路。
// ─────────────────────────────────────────────────────────────
import type { AnchorEntry, AnchorLookup } from './geometry';
import { resolvePlace } from './geometry';
import type { Place } from './types';

const ID_RE = /^[A-Za-z_][\w-]*$/;

export interface Registry {
  /** 登记一个可引用对象；id 未提供则跳过。重复/非法 id 构建期报错 */
  register(id: string | undefined, where: string, make: () => AnchorEntry): void;
  /** 解析 id（带缓存）；未知 id 报错并列出全部已登记 id；循环引用报错输出完整链路 */
  resolve(id: string): AnchorEntry;
  /** 把 Place（[x,y] 或锚点字符串）解析为坐标，错误信息带 name 与 where 上下文 */
  place(p: Place, where: string): ReturnType<typeof resolvePlace>;
  /** 解析全部登记项（debug 叠加层用） */
  resolveAll(): void;
  /** 已解析的条目（debug 叠加层用） */
  resolved(): Map<string, AnchorEntry>;
  /** 供 geometry.resolvePlace 使用的查找接口 */
  lookup: AnchorLookup;
}

export function createRegistry(name: string): Registry {
  const entries = new Map<string, AnchorEntry>();
  const pendings = new Map<string, { where: string; make: () => AnchorEntry }>();
  const resolving = new Set<string>();
  const chain: string[] = [];

  const register = (id: string | undefined, where: string, make: () => AnchorEntry) => {
    if (id === undefined) return;
    if (!ID_RE.test(id)) throw new Error(`${where}: id "${id}" 非法（须以字母/下划线开头，仅含字母数字 _ -）`);
    if (pendings.has(id)) throw new Error(`${where}: id "${id}" 重复`);
    pendings.set(id, { where, make });
  };

  const resolve = (id: string): AnchorEntry => {
    const cached = entries.get(id);
    if (cached) return cached;
    if (resolving.has(id)) throw new Error(`${name}: 锚点循环引用 ${[...chain, id].join(' → ')}`);
    const p = pendings.get(id);
    if (!p) {
      const known = [...pendings.keys()].join(', ') || '（无）';
      throw new Error(`${name}: 未知的 id "${id}"；已定义：${known}`);
    }
    resolving.add(id);
    chain.push(id);
    try {
      const entry = p.make();
      entries.set(id, entry);
      return entry;
    } finally {
      resolving.delete(id);
      chain.pop();
    }
  };

  const lookup: AnchorLookup = { get: resolve, ids: () => [...pendings.keys()] };
  const place = (p: Place, where: string) => resolvePlace(p, lookup, `${name} ${where}`);

  return {
    register,
    resolve,
    place,
    resolveAll: () => {
      for (const id of pendings.keys()) resolve(id);
    },
    resolved: () => entries,
    lookup,
  };
}
