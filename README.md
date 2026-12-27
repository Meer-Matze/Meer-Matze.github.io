# Meer-Matze 的博客

[![Build and Check](https://github.com/Meer-Matze/Meer-Matze.github.io/actions/workflows/build.yml/badge.svg)](https://github.com/Meer-Matze/Meer-Matze.github.io/actions/workflows/build.yml)

基于 CuteLeaf 的开源主题 [Firefly](https://github.com/CuteLeaf/Firefly)（Astro + Svelte）定制的个人博客，部署在 GitHub Pages。

**在线访问：<https://meer-matze.github.io>**

## 写什么

以课程笔记和自学整理为主，边写边复习：

- **计算机系统**（CSAPP）：信息的表示与处理、程序的机器级表示、处理器结构体系、优化程序性能、存储器层次结构、虚拟内存、链接、异常控制流等
- **操作系统**：操作系统介绍、CPU 虚拟化、内存虚拟化、并发、持久化
- **计算机网络**：从因特网组成到链路层、网络层、运输层、应用层的系列笔记，含无线网络与网络安全
- **数据结构与算法**：AVL 树、红黑树、B 树与 B+ 树、哈希表、字典树、图算法、KMP、ST 表等实现与笔记
- **系统编程**：C++ Socket 编程、Reactor 模式与 epoll、IOCP 与 Proactor、协程
- **其他**：大学物理、电路原理、模拟电路、数字逻辑、最优化方法等

## 自研亮点：`<Diagram>` 示意图组件

`src/components/custom/diagram/` 是本项目最有特色的部分：一个描述 SVG 示意图的小型 DSL。在 MDX 里用 props 声明图元，构建期编译为纯静态 SVG（零客户端 JS），完整 API 见 [src/components/custom/README.md](src/components/custom/README.md)。

- **锚点定位**：图元通过 `id.side`、`id.side@dx,dy` 相互引用定位，声明顺序无关，改布局不用手调坐标；未定义引用、循环引用在构建期报错
- **Span 富文本**：文字片段可单独加粗、变色、加上下标，相邻同样式片段自动合并
- **明暗主题**：一份 Spec 同时适配亮 / 暗两套配色，切换由 CSS（`html.dark`）完成
- **构建期校验**：字段白名单加锚点解析校验，写错是构建失败而不是静默画错
- 内置寄存器、运算节点、ALU 梯形、数据库圆柱等预设，形状支持自定义扩展

博客里 CSAPP、计算机网络等文章的示意图大多出自它。

## 技术栈

- 框架：Astro 7（静态输出）+ Svelte 5 岛屿 + TypeScript
- 样式：Tailwind CSS 4
- 内容：MDX、KaTeX 公式、Expressive Code 代码高亮、remark / rehype 插件链
- 搜索：Pagefind 构建期索引
- 测试：Vitest（单元 + 渲染层）、Playwright
- 工具链：pnpm、Biome

## 常用命令

依赖 pnpm（`preinstall` 强制）与 Node ≥ 22（CI 使用 24）。

| 命令 | 说明 |
| --- | --- |
| `pnpm dev` | 本地开发服务器 |
| `pnpm build` | 完整构建：数据 / LQIP 预生成 → Astro 构建 → 字体子集 → Pagefind 索引 |
| `pnpm check` | Astro 诊断 |
| `pnpm type-check` | TypeScript 类型检查 |
| `pnpm test` | 单元测试（53 项） |
| `pnpm test:render` | 渲染层测试（共 57 项，含单元测试） |
| `pnpm test:code-groups` | Playwright 代码分组测试（需 Chromium） |
| `pnpm lint` / `pnpm format` | Biome 检查与格式化 |
| `pnpm new-post` | 新建一篇文章 |

## 部署

推送到 `main` 由 GitHub Actions 处理（Node 24 + pnpm）：

- **Build and Check**（[build.yml](.github/workflows/build.yml)）：push 与 PR 触发，跑 astro check、类型检查、构建与全部测试
- **Deploy to GitHub Pages**（[deploy.yml](.github/workflows/deploy.yml)）：push 触发，构建产物发布到 GitHub Pages

## 致谢与许可

- 上游主题 [Firefly](https://github.com/CuteLeaf/Firefly) 以 MIT 协议开源，本仓库是它的定制 fork，感谢 CuteLeaf 及上游作者
- 本仓库同样以 [MIT](LICENSE) 协议开源
