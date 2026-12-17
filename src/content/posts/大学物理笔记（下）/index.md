---
title: 大学物理笔记（下）
published: 2026-05-02
updated: 2026-09-11
description: "基于学长手写笔记及上课课件的大雾笔记"
image: ""
tags: [物理, 笔记]
category: "大学数理"
series: "大学物理"
seriesOrder: 2
draft: false
lang: "zh-CN"
slug: academic-physics-notes-2
---

# 第9章 气体动理论

## 9.1 基本概念

- **热力学系统**：由大量微观粒子组成的宏观物体或系统．$1\mathrm{mol}$ 物质包含 $6.02\times 10^{23}$ 个微粒．
- **系统分类**：孤立系统（无交换）、封闭系统（仅能量交换）、开放系统（物质和能量交换）．
- **宏观量**：可直接测量．分**广延量**（有累加性）和**强度量**（无累加性）．
- **微观量**：描写单个粒子状态，不可直接测量．
- **热力学状态**：
  - **平衡态**：宏观性质不随时间变化，是动态平衡．
  - **非平衡态**：宏观性质随时间变化．

## 9.2 理想气体状态方程

- **理想气体**：严格遵守状态方程的气体．
- **热力学第零定律**：若A与C热平衡，B与C热平衡，则A与B热平衡．定义了温度．
- **状态方程**：

  $$
  pV = \frac{m}{M}RT = \nu RT
  $$
  - $R=8.31 \;\mathrm{J/(mol\cdot K)}$ 为摩尔气体常数
  - $M$ 为摩尔质量，$\nu$ 为物质的量

  $$
  p = nkT
  $$
  - $n=\frac{N}{V}$ 为分子数密度
  - $k=\frac{R}{N_A} = 1.38 \times 10^{-23} \mathrm{J/K}$ 为玻尔兹曼常数

### 典型例题

> [!QUESTION] 例1（打气筒）
> 每打一次将压强 $p_0$、温度 $T_0$、体积 $V_0$ 的空气打入容积 $V$ 的容器．欲使容器内压强由 $p_0$ 变为 $p$，温度由 $T_0$ 变为 $T$，求打气次数．

**解**：容器初质量 $m_0 = \dfrac{p_0 V M}{R T_0}$，末质量 $m = \dfrac{pVM}{RT}$．每次打入质量：

$$
\Delta m = \frac{p_0 V_0 M}{R T_0}
$$

次数：

$$
n = \frac{m - m_0}{\Delta m} = \frac{V}{V_0}\left(\frac{pT_0}{p_0 T}-1\right)
$$

## 9.3 理想气体微观模型与压强

- **微观模型**：质点；除碰撞外无相互作用；完全弹性碰撞．
- **统计假设**：
  - 无宏观定向流动 $\bar{\bm v}_x = \bar{\bm v}_y = \bar{\bm v}_z = 0$
  - 速度分布各向同性

    $$
    \overline{v_x^2} = \overline{v_y^2} = \overline{v_z^2} = \frac{1}{3}\overline{v^2}
    $$

    $\displaystyle\overline{v_x^2} = \frac{1}{N}\sum_{i=1}^Nv_{i_x}^2$

- **压强公式**：

  $$
  p = \frac{2}{3} n \bar{\varepsilon}_{k}
  $$

  其中 $\bar{\varepsilon}_{k}$ 为分子平均平动动能．

- **温度微观本质**：

  $$
  \bar{\varepsilon}_{k} = \frac{1}{2}m\overline{v^2} = \frac{3}{2}kT
  $$

### 典型例题

> [!QUESTION] 例
> 质量为 $m$，，摩尔质量为 $M$，温度为 $T$ 的理想气体，装在容积为 $V$ 的密闭容器内，容器以速度 $v$ 作匀速直线运动．若容器突然停止，定向运动动能全部转换为分子的热运动动能，求平衡后容器内氦气的温度和压强的增加量．

**解**：容器定向运动动能为 $E_k = \frac{1}{2}mv^2$

容器突然停止，系统无热量交换（绝热），动能全部转化为内能增量：

$$
E_k = \Delta E = N \cdot \frac32 k\Delta T \implies \Delta T = \frac{Mv^2}{3R}
$$

由理想气体状态方程：

$$
\Delta p = nk\Delta T = \frac{NR}{N_AV}\Delta T = \frac{mv^2}{3V}
$$

## 9.4 麦克斯韦速率分布

- 速率分布函数 $f(v)$：$f(v)\mathrm{d}v = \dfrac{\mathrm{d}N_v}{N}$ 表示速率在 $v$ 到 $v+\mathrm{d}v$ 的分子数占总分子数的比例（速率密度）
  - 归一化：$\displaystyle\int_0^\infty f(v)\mathrm{d}v = 1$

- **麦克斯韦速率分布**：

  $$
  f(v) = 4\pi \left(\frac{m}{2\pi kT}\right)^{\frac{3}{2}} \exp\left(\frac{-mv^2}{2kT}\right) v^2
  $$
  - 图像先升后降，峰值对应最概然速率 $v_p$
  - 温度升高时，分子热运动加剧，速率较少的分子数减少，速率较大的分子数增加，速率分布曲线最高点向速率大的方向移动，曲线变为平坦

- **三种统计速率**：
  - 最概然速率（分布函数峰值对应速度） $v_p = \sqrt{\dfrac{2kT}{m}} = \sqrt{\dfrac{2RT}{M}} \approx 1.41\sqrt{\dfrac{RT}{M}}$
  - 平均速率 $\overline{v} = \sqrt{\dfrac{8kT}{\pi m}} = \sqrt{\dfrac{8RT}{\pi M}} \approx 1.60\sqrt{\dfrac{RT}{M}}$
  - 方均根速率 $\sqrt{\overline{v^2}} = \sqrt{\dfrac{3kT}{m}} = \sqrt{\dfrac{3RT}{M}} \approx 1.73\sqrt{\dfrac{RT}{M}}$
  - 大小关系：$\sqrt{\overline{v^2}} > \overline{v} > v_p$

### 典型例题

> [!QUESTION] 例1（速率分布）
> 设由 $N$ 个分子组成的理想气体，速率分布函数为
>
> $$
> f(v) = \begin{cases}
> -A(v-v_0)v, & 0\le v \le v_0\\[0.5em]
> 0, & else
> \end{cases}
> $$
>
> 求：（1）$A$；（2）最概然速率 $v_p$；（3）平均速率和方均根速率；（4）分子速率在 $0\sim v_p$ 之间的分子的平均速率．

**解**：（1）由归一化，

$$
\int_0^{v_0} -A(v-v_0)v\mathrm{d}v = 1 \implies A = \frac{6}{v_0^3}
$$

（2） 最概然速率 $v_p$ 对应 $f(v)$ 的极大值点，解 $f'(v) = 0$ 得 $v_p = \frac{v_0}{2}$

（3）

$$
\overline{v} = \int_0^{v_0} v f(v)\mathrm{d}v = \frac{1}{2}v_0, \qquad\qquad \sqrt{\overline{v^2}} = \sqrt{\int_0^{v_0} v^2 f(v)\mathrm{d}v} = \sqrt{\frac{3}{10}}v_0
$$

（4） 分子数 $N_{0\sim v_p} = N\displaystyle\int_0^{v_p} f(v)\mathrm{d}v = \frac{N}{2}$，则

$$
\overline{v}_{0\sim v_p} = \frac{\displaystyle\int_0^{v_p}v\mathrm{d}N}{N_{0\sim v_p}}= \frac{N\displaystyle\int_0^{\frac{v_0}{2}} v f(v)\mathrm{d}v}{N_{0\sim v_p}} = \frac{5}{16}v_0
$$

## 9.5 玻尔兹曼分布

- 势能分布函数 $f(\varepsilon_p)$：$f(\varepsilon_p)\mathrm{d}\varepsilon_p = \dfrac{\mathrm{d}N_{\varepsilon_p}}{N}$ 表示势能在 $\varepsilon_p$ 到 $\varepsilon_p+\mathrm{d}\varepsilon_p$ 的分子数占总分子数的比例（势能密度）
  - 归一化：$\displaystyle\int_0^\infty f(\varepsilon_p)\mathrm{d}\varepsilon_p = 1$

- **重力场中的分布**：等温平衡状态下，若单个分子在高度为 $h$ 处的势能为 $\varepsilon_p=mgh$，则分子数密度 $n(h)$ 与压强 $p(h)$ 随高度变化的规律为

  $$
  n(h)=n_0\exp\left(-\frac{Mgh}{RT}\right),
  \qquad
  p(h)=p_0\exp\left(-\frac{Mgh}{RT}\right)
  $$
  - $\frac{m}{k}=\frac{M}{R}$

- **麦克斯韦—玻尔兹曼能量分布**：$\dfrac{\mathrm{d}N_{\bm{v},\bm{r}}}{N} = f(\bm{v},\bm{r})\mathrm{d}\bm{v}\mathrm{d}\bm{r}$，在分子速度和位置独立的情况下，则

  $$
  f(\bm{v},\bm{r})=f(\bm{v})f(\bm{r})=f_0\left(\frac{m}{2\pi kT}\right)^{\frac32}\exp\left(-\frac{\varepsilon}{kT}\right)
  $$

- **能量分布**：分子在能量 $\varepsilon$ 到 $\varepsilon+\mathrm{d}\varepsilon$ 之间的概率为 $F(\varepsilon)\mathrm{d}\varepsilon$，其中
  - 归一化：$\displaystyle\int_0^\infty F(\varepsilon)\mathrm{d}\varepsilon=1$．
  - 最概然能量：$\displaystyle\varepsilon_p=\frac12kT$，对应 $F(\varepsilon)$ 的峰值．
  - 平均能量：$\displaystyle\bar{\varepsilon}=\int_0^\infty\varepsilon F(\varepsilon)\mathrm{d}\varepsilon=\frac32kT$．

### 典型例题

> [!QUESTION] 例1
> 设气体分子的平均动能 $\bar{\varepsilon}_k = \frac12mv^2$ 在 $\varepsilon\sim \varepsilon + d\varepsilon$ 之间的概率为 $\mathrm{d}w = F(\varepsilon)\mathrm{d}\varepsilon$，试用麦克斯韦速率分布函数求（1） $F(\varepsilon)$；（2）最概然能量；（3）平均能量 $\bar{\varepsilon}$．

**解**：由

$$
\varepsilon = \frac12mv^2\implies v = \sqrt{\frac{2\varepsilon}{m}}\implies \mathrm{d}v = \frac{\mathrm{d}\varepsilon}{\sqrt{2m\varepsilon}}
$$

有 $\mathrm{d}w=f(v)\mathrm{d}v=F(\varepsilon)\mathrm{d}\varepsilon$．因此

$$
F(\varepsilon)
= f\left(\sqrt{\frac{2\varepsilon}{m}}\right)\frac{\mathrm{d}v}{\mathrm{d}\varepsilon}
= \frac{2}{\sqrt{\pi}}\frac{\sqrt{\varepsilon}}{(kT)^{3/2}}\exp\left(-\frac{\varepsilon}{kT}\right)
$$

（1）能量分布函数为

$$
F(\varepsilon)=\frac{2}{\sqrt{\pi}}\frac{\sqrt{\varepsilon}}{(kT)^{3/2}}\exp\left(-\frac{\varepsilon}{kT}\right)
$$

（2）最概然能量由 $F'(\varepsilon)=0$ 确定：

$$
\frac{1}{2\varepsilon}-\frac{1}{kT}=0
\quad\Longrightarrow\quad
\varepsilon_p=\frac12kT
$$

（3）平均能量为

$$
\bar{\varepsilon}
=\int_0^\infty \varepsilon F(\varepsilon)\mathrm{d}\varepsilon
=\frac{2kT}{\sqrt{\pi}}\int_0^\infty x^{3/2}\mathrm{e}^{-x}\mathrm{d}x
 =\frac{2kT}{\sqrt{\pi}}\Gamma\left(\frac52\right)
 =\frac32kT
$$

## 9.6 能量均分定理和理想气体内能

- 自由度 $i$：分子能量中独立的速度和坐标的二次项数目．

  | 分子\自由度              | 平动自由度 | 转动自由度 | 总自由度 $i$ |
  | ------------------------ | :--------: | :--------: | :----------: |
  | 单原子分子               |     3      |     0      |      3       |
  | 线性分子（如双原子分子） |     3      |     2      |      5       |
  | 非线性多原子分子         |     3      |     3      |      6       |

- **能量均分定理**：每个自由度的平均能量为 $\frac12kT$，因此，分子的平均能量为 $\bar{\varepsilon} = \frac{i}{2}kT$
- **理想气体内能**：分子动能与分子内原子间势能之和
  $$
  E = \frac{i}{2}NkT = \frac{i}{2}\nu RT
  $$
  - $k$ 为玻尔兹曼常数，$N$ 为分子数，$\nu$ 为物质的量，$R$ 为气体常数．

### 典型例题

> [!question] 例1
> 绝热容器体积为 $2V$，内有一绝热隔板将容器等分为 A, B 两部分．设 A 部分有 1 mol单原子理想气体，B 部分有 2 mol双原子理想气体，两部分压强均为 $p$．现移除隔板，求混合后气体的压强和温度．

**解**：$V_A = V_B = V$．初始状态由理想气体状态方程确定：

- A 部分（单原子，$i_A=3$）：$pV = 1\cdot R T_A \implies T_A = \frac{pV}{R}$
- B 部分（双原子，$i_B=5$）：$pV = 2\cdot R T_B \implies T_B = \frac{pV}{2R}$

整个容器绝热且刚性（$V_{total}=2V$ 恒定），无外界热量交换且不做外功，总内能守恒：

$$
\Delta E = 0 \implies E_i = E_f
$$

初始总内能（利用 $U = \frac{i}{2}nRT$）：

$$
E_i = \frac{i_A}{2}n_A R T_A + \frac{i_B}{2}n_B R T_B = \frac{3}{2}\cdot 1\cdot R\cdot\frac{pV}{R} + \frac{5}{2}\cdot 2\cdot R\cdot\frac{pV}{2R} = \frac{3}{2}pV + \frac{5}{2}pV = 4pV
$$

设混合后终态温度为 $T_f$，终态总内能：

$$
E_f = \left(\frac{i_A}{2}n_A + \frac{i_B}{2}n_B\right) R T_f = \left(\frac{3}{2}\cdot 1 + \frac{5}{2}\cdot 2\right) R T_f = \frac{13}{2}R T_f
$$

由 $E_i = E_f$ 解得终态温度：

$$
T_f = \frac{8pV}{13R}
$$

终态压强由总状态方程得：

$$
p_f = \frac{(n_A+n_B)RT_f}{V_{total}} = \frac{3R}{2V}\cdot\frac{8pV}{13R} = \frac{12}{13}p
$$

## 9.7 平均自由程与碰撞频率

- **平均碰撞频率** $\overline{Z}$：单位时间内，一个分子与其它分子碰撞的平均次数．
  $$
  \overline{Z} = \sqrt{2}\pi d^2 n\overline{v}
  $$
- **平均自由程** $\overline{\lambda}$：一个分子在两次碰撞之间运动的平均路程．
  $$
  \overline{\lambda} = \frac{\overline{v}}{\overline{Z}} = \frac{1}{\sqrt{2}\pi d^2 n} = \frac{kT}{\sqrt{2}\pi d^2 p}
  $$

### 典型例题

> [!QUESTION] 例1
> 在一直径为 $D=1\text{ cm}$ 的球形容器中充满氮气，设氮气分子有效直径 $d=10^{-10}\text{ m}$，求（1）标准状态下氮气分子平均碰撞频率；（2）0°C时，氮气分子彼此不发生碰撞时的压强．

**解**：标准状态：$p_0 = 1.01\times 10^5 \mathrm{Pa}$，$T_0 = 273 \mathrm{K}$．

氮气摩尔质量 $M = 28\times 10^{-3} \mathrm{kg/mol}$，分子质量 $m = \frac{M}{N_A}$．

（1） 平均碰撞频率 $\overline{Z} = \sqrt{2}\pi d^2 n \overline{v}$

分子数密度 $n = \dfrac{p_0}{kT_0}$，平均速率 $\overline{v} = \sqrt{\dfrac{8kT_0}{\pi m}}$．代入得：

$$
\overline{Z} \approx 5.4\times 10^8\;\mathrm{s^{-1}}
$$

（2） “彼此不发生碰撞”意味着平均自由程 $\overline{\lambda}$ 至少达到容器尺度（直径 $D$）．

由

$$
\overline{\lambda} = \frac{kT}{\sqrt{2}\pi d^2 p} \ge D
$$

解得压强上限：

$$
p \le \frac{kT_0}{\sqrt{2}\pi d^2 D}\approx 8.5 \;\mathrm{Pa}
$$

---

# 第10章 热力学基础

## 10.1 基本概念与定律

- 热量：系统通过传热方式与外界交换的度量 $Q$
- **热力学第一定律**：系统吸热=内能增加+对外做功
  $$
  Q = \Delta E + W
  $$
- **准静态过程**：$p-V$ 图上可用曲线表示，功 $W = \int p dV$．

## 10.2 热容量与典型过程

- **摩尔热容**：
  - **定容摩尔热容**：理想气体在定容条件下吸收热量 $\mathrm{d} Q_{V}$ 时，温度升高 $\mathrm{d}T$，则
    $$
    C_{V,\,m} =\frac{\mathrm{d}Q_{V}}{\nu\,\mathrm{d}T} = \frac{i}{2}R
    $$
  - **定压摩尔热容**：理想气体在定压条件下吸收热量 $\mathrm{d} Q_{p}$ 时，温度升高 $\mathrm{d}T$，则
    $$
    C_{p,m} =\frac{\mathrm{d}Q_{p}}{\nu\,\mathrm{d}T} =\frac{i+2}{2}R
    $$
  - **迈耶公式**：$C_{p,m} = C_{V,m} + R$
  - **摩尔热容比**：$\gamma = \dfrac{C_{p,m}}{C_{V,m}} = \dfrac{i+2}{i}$
- **四个典型等值过程** (准静态)：
  - **等体过程**：$\mathrm{d}V=0$
    $$
    \mathrm{d}W=0, \qquad \mathrm{d}Q_V = \mathrm{d}E = \nu C_{V,m}\mathrm{d} T
    $$
  - **等压过程**：$\mathrm{d}p=0$
    $$
    \mathrm{d}W = p\mathrm{d} V = \nu R\mathrm{d} T, \qquad \mathrm{d}Q_p = \mathrm{d}E + \mathrm{d}W = \nu C_{p,m}\mathrm{d} T
    $$
  - **等温过程**：$\mathrm{d}T=0$
    $$
    \mathrm{d} E = 0,\qquad Q_T = W = \nu RT\ln\frac{V_2}{V_1} = \nu RT\ln\frac{p_1}{p_2}
    $$
  - **绝热过程**：$Q=0$
    $$
    \mathrm{d}W = -\mathrm{d} E = -\nu C_{V,m}\mathrm{d} T,\qquad W = \frac{p_1V_1-p_2V_2}{\gamma-1}
    $$
    - 泊松方程：
      $$
      \begin{cases}
      p\mathrm{d}V = -\nu C_{V,m}\mathrm{d} T\\
      pV = \nu RT
      \end{cases} \implies \frac{\mathrm{d}V}{V} + \frac{C_{V,m}}{R}\frac{\mathrm{d}T}{T} = 0 \implies \begin{cases}
      V^{\gamma-1}T = \textit{const}\\
      pV^\gamma = \textit{const}\\
      p^{\gamma-1}T^{-\gamma} = \textit{const}
      \end{cases}
      $$

- 理想气体的多方过程：当多方指数 $n=0,\,1,\,\gamma,\,\infty$ 时，分别对应等压、等温、绝热、等体过程．

  $$
  pV^n = \textit{const}
  $$
  - **多方过程的热力学关系**：
    $$
    W =\begin{cases}
    \dfrac{p_2V_2-p_1V_1}{1-n}, & n\neq 1\\[1.2em]
    \nu RT\ln\dfrac{V_2}{V_1}, & n=1
    \end{cases}
    $$

### 典型例题

> [!QUESTION] 例1（绝热过程测量 $\gamma$）
> 一端开口，体积为 $V$ 的竖直玻璃管内气压为 $p$，管口有横截面积为 $S$，质量为 $m$ 的小球恰好堵住管口．当小球被轻推后，它会在管内做简谐振动．试求小球振动周期 $T$ 与气体绝热指数 $\gamma$ 的关系．

**解**：设平衡位置为原点，小球向管内位移为 $x(t)$（$|x| \ll V/S$），气体体积变化 $\mathrm{d}V = -S\mathrm{d}x$．

绝热过程满足泊松方程 $pV^\gamma = \text{\textit{const}}$，取微分得：

$$
V^\gamma \mathrm{d}p + \gamma p V^{\gamma-1} \mathrm{d}V = 0 \implies \mathrm{d}p = -\gamma \frac{p}{V} \mathrm{d}V = \gamma \frac{p}{V} S \mathrm{d}x
$$

小球受回复力 $F = -S \mathrm{d}p = -\gamma \frac{p S^2}{V} x$．

由牛顿第二定律建立运动微分方程：

$$
m \frac{\mathrm{d}^2 x}{\mathrm{d}t^2} = -\gamma \frac{p S^2}{V} x
$$

即标准简谐振动方程 $\ddot{x} + \frac{\gamma p S^2}{mV}x = 0$．

角频率 $\omega = \sqrt{\dfrac{\gamma p S^2}{mV}}$，振动周期为

$$
T = \frac{2\pi}{\omega} = 2\pi\sqrt{\frac{mV}{\gamma p S^2}}
$$

由此可测量 $\gamma = \dfrac{4\pi^2 mV}{p S^2 T^2}$．

## 10.3 循环过程

- **循环过程**：系统经过一系列状态变化后回到初始状态，$\Delta E = 0$，$\Delta S = 0$．
- **热机**：从高温热源吸热 $Q_1$，对外做功 $W$，向低温热源放热 $Q_2$，效率为
  $$
  \eta = \frac{W}{Q_1} = 1 - \frac{Q_2}{Q_1}
  $$
- **制冷机**：从低温热源吸热 $Q_2$，外界对其做功 $W$，向高温热源放热 $Q_1$，制冷系数为
  $$
  \varepsilon = \frac{Q_2}{W} = \frac{Q_2}{Q_1-Q_2}
  $$
- **卡诺循环**：效率 $\eta_C = 1 - \frac{T_2}{T_1}$，制冷系数 $\varepsilon_C = \frac{T_2}{T_1-T_2}$．
- **卡诺定理**：在相同高低温热源间工作的可逆机效率相等且最大，$\eta \le 1 - \frac{T_2}{T_1}$．
- **热力学第二定律**：
  - 开尔文表述：不能从单一热源吸热全部对外做功而不引起其它变化．
  - 克劳修斯表述：热量不能自动从低温物体传向高温物体而不引起其它变化．
  - 实质：一切与热现象有关的实际宏观过程都是不可逆的．

### 典型例题

> [!QUESTION] 例1
> 1 mol 理想气体在 400 K 和 300 K 的热库之间做卡诺循环，在 400 K 等温线上初体积为 1L，末体积为 5L，求：
>
> （1）热机效率；
>
> （2）每循环从高温热源吸收的热量、气体所做的净功、气体传给低温热源的热量；
>
> （3）若要使热机效率提高到 50%，低温热源保持不变，高温热源的温度应增加多少？

**解：**
（1）卡诺循环效率仅取决于热源温度：

$$
\eta = 1 - \frac{T_2}{T_1} = 1 - \frac{300}{400} = 0.25 = 25\%
$$

（2）高温等温膨胀吸热 $Q_1$（等温过程 $\Delta E = 0$，$Q = W$）：

$$
Q_1 = \nu R T_1 \ln\frac{V_2}{V_1} = 1 \times 8.31 \times 400 \times \ln 5 \approx 5348 \text{ J}
$$

净功 $W = \eta Q_1 = 0.25 \times 5348 \approx 1337 \text{ J}$

传给低温热源热量 $Q_2 = Q_1 - W = 5348 - 1337 = 4011 \text{ J}$

（3）设新高温为 $T_1'$，要求 $\eta' = 1 - \frac{T_2}{T_1'} = 0.5$：

$$
\frac{300}{T_1'} = 0.5 \implies T_1' = 600 \text{ K}
$$

高温热源温度应增加 $\Delta T = 600 - 400 = 200 \text{ K}$．

> [!QUESTION] 例2
> 一密闭容器内盛有 $\nu \;\mathrm{mol}$ 的氦气，可视为理想气体．该气体经历如图所示的可逆循环过程．求：（1）Ⅱ→Ⅲ 过程中气体系统的最高温度；（2）此循环的效率．
> ![例2](10.3-exa-2.png)

**解**：（1）对Ⅱ→Ⅲ，有

$$
p = -\frac{p_0}{V_0}V + 4p_0 \implies T=\frac{pV}{\nu R} = -\frac{p_0}{\nu R V_0}V^2 + \frac{4p_0}{\nu R}V
$$

于是，当 $V=2V_0$ 时，$T$ 取得最大值：$T_{\max} = \frac{4p_0V_0}{\nu R}$

（2）Ⅱ→Ⅲ过程的绝热点有 $\mathrm{d}Q = 0$，即

$$
\mathrm{d} Q = \mathrm{d} E + \mathrm{d} W  = 0 \implies p\mathrm{d}V = -\frac{3}{2}\nu R\mathrm{d}T
$$

同时，由状态方程得，

$$
p\mathrm{d}V + V\mathrm{d}p = \nu R\mathrm{d}T \implies \frac{5}{3}p\mathrm{d}V + V\mathrm{d}p = 0
$$

又有过程方程 $\mathrm{d}p = -\frac{p_0}{V_0}\mathrm{d}V$，代入上式得绝热点

$$
V_Q = \frac{5}{2}V_0,\qquad p_Q = \frac{3}{2}p_0,\qquad T_Q = \frac{15}{4}\frac{p_0V_0}{\nu R}
$$

循环过程净对外做功：

$$
W = \frac{1}{2}(3p_0-p_0)(3V_0-V_0) = 2p_0V_0
$$

吸热分为两部分：Ⅰ→Ⅱ 和 Ⅱ→Q，于是

$$
\begin{align*}
Q_{\text{I}\to \text{II}} &=\frac{3}{2}\nu R(T_2-T_1)=3p_0V_0\\[1em]
Q_{\text{II}\to Q} &=\Delta E + W_{\text{II}\to Q} = \frac{3}{2}\nu R(T_Q-T_2) + \frac{1}{2}(\frac{3}{2}p_0+3p_0)(\frac{5}{2}V_0-V_0) = \frac{9}{2}p_0V_0
\end{align*}
$$

那么

$$
\eta = \frac{W}{Q} = \frac{2p_0V_0}{3p_0V_0 + \frac{9}{2}p_0V_0} = \frac{4}{15}
$$

## 10.4 熵

- **熵**：可逆过程中系统吸收的热量与温度的比值的积分，表示系统的无序程度或不确定性．

  $$
  S = \int \frac{\mathrm{d}Q_{\text{rev}}}{T}
  $$
  - 理想气体熵变公式：
    $$
    \Delta S = \nu C_{V,m}\ln\frac{T_2}{T_1} + \nu R\ln\frac{V_2}{V_1}
    $$
  - 固液体熵变公式：比热容为 $C$，质量为 $m$

    $$
    \Delta S = mC \ln\frac{T_2}{T_1}
    $$

  - 微观解释：熵是系统可能微观状态数的度量，设系统可能的微观状态数为 $\Omega$，则熵为
    $$
    S = k\ln\Omega
    $$

- 若一个事件存在 $N$ 种可能状态，第 $i$ 种状态的概率为 $p_i$，则其 Shannon 信息熵为

  $$
  H=-\sum_i p_i\ln p_i.
  $$

  其中 $p_i$ 是第 $i$ 个状态的概率．

### 典型例题

> [!QUESTION] 例1
> 如图所示，1 mol 理想气体在初态 1 时温度 $T_1 = 300\,\mathrm{K}$，经不同过程到达终态 3，其中 1 → 2, 4 → 3 均为等压过程；2 → 3 为等体 过程；1 → 3 为等温过程；1 → 4 为绝热过程，试分别由三条路径计算熵变 $S_3 - S_1$：（1）1 → 2 → 3；（2）1 → 3；（3）1 → 4 → 3．
> ![例1](10.4-exa-1.png)

**解**：（1）1 → 2 → 3：

$$
S_3-S_1=\int_{T_1}^{T_2}\frac{\nu C_{p,m}}{T}\mathrm{d}T+\int_{V_2}^{V_3}\frac{\nu C_{V,m}}{T}\mathrm{d}T
= \nu C_{p,m}\ln\frac{T_2}{T_1} + \nu C_{V,m}\ln\frac{T_3}{T_2}
$$

同时，1 → 2 为等压过程，$\frac{T_2}{T_1} = \frac{V_2}{V_1}$；2 → 3 为等体过程，$\frac{T_3}{T_2} = \frac{p_3}{p_2} = \frac{p_3}{p_1}$；1 → 3 为等温过程，$\frac{V_3}{V_1} = \frac{p_1}{p_3}\implies \frac{T_3}{T_2}=\frac{V_1}{V_2}$．那么

$$
S_3-S_1 = \nu C_{p,m}\ln\frac{V_2}{V_1} + \nu C_{V,m}\ln\frac{V_1}{V_2} = \nu (C_{p,m}-C_{V,m})\ln\frac{V_2}{V_1} = \nu R\ln\frac{V_2}{V_1} \approx 5.76 \mathrm{J/K}
$$

（2）1 → 3：

$$
S_3-S_1 = \int_{V_1}^{V_3}\frac{\nu R}{V}\mathrm{d}V = \nu R\ln\frac{V_3}{V_1} = \nu R\ln\frac{V_2}{V_1} \approx 5.76 \mathrm{J/K}
$$

（3）1 → 4 → 3：

由于1 → 4为可逆绝热过程，熵变 $\Delta S_{1\to4} = 0$．

$$
S_3-S_1 = S_4-S_1 + S_3-S_4 = 0+\int_{T_4}^{T_3}\frac{\nu C_{p,m}}{T}\mathrm{d}T = \nu C_{p,m}\ln\frac{T_3}{T_4} = \nu C_{p,m}\ln\frac{T_1}{T_4}
$$

绝热过程满足 $T V^{\gamma-1} = \textit{const}$，则

$$
\frac{T_1}{T_4} = \left(\frac{V_4}{V_1}\right)^{\gamma-1}
$$

又有 $\frac{V_4}{V_3}=\frac{T_4}{T_1}$，代入得

$$
\frac{T_1}{T_4} =\left(\frac{V_3}{V_1}\right)^{\frac{\gamma-1}{\gamma}}
$$

于是

$$
S_3-S_1 = \frac{\gamma-1}{\gamma}\nu C_{p,m}\ln\frac{V_3}{V_1} = R\ln2 = 5.76 \mathrm{J/K}
$$

> [!QUESTION] 例2
> 一封闭绝热筒，被一个与绝热筒密接而无摩擦的导热活塞分为两部分，体积均为 $V_0$．将活塞固定在中间位置，均充满空气，初始温度均为 $T_0$，左侧空气的压强为 $p_0$，右侧空气的压强为 $3p_0$．现将活塞释放，求平衡后两侧空气的压强、温度及熵变．

**解**：整个系统为绝热孤立系统，总内能守恒，总体积 $V=2V_0$ 恒定．活塞导热且无摩擦，终态必满足机械平衡（压强相等）和热平衡（温度相等）．

设终态压强为 $p_f$，温度为 $T_f$，左、右侧体积分别为 $V_L, V_R$．

（1）整体绝热、无做功，内能不变，末温度 $T_f = T_0$

（2）终态满足理想气体状态方程：

$$
p_f V_L = \nu_L R T_f = p_0 V_0, \quad p_f V_R = \nu_R R T_f = 3p_0 V_0
$$

两式相加，利用 $V_L + V_R = 2V_0$：

$$
p_f (V_L + V_R) = 4p_0 V_0 \implies p_f \cdot 2V_0 = 4p_0 V_0 \implies p_f = 2p_0
$$

进而得体积：

$$
V_L = \frac{p_0 V_0}{p_f} = \frac{V_0}{2}, \quad V_R = \frac{3p_0 V_0}{p_f} = \frac{3V_0}{2}
$$

（3）左侧熵变：

$$
\Delta S_L = \nu_L R \ln\frac{V_L}{V_0} = \frac{p_0 V_0}{RT_0} R \ln\frac{1}{2} = -\frac{p_0 V_0}{T_0} \ln 2
$$

右侧熵变：

$$
\Delta S_R = \nu_R R \ln\frac{V_R}{V_0} = \frac{3p_0 V_0}{RT_0} R \ln\frac{3}{2} = \frac{3p_0 V_0}{T_0} \ln\frac{3}{2}
$$

系统总熵变：

$$
\Delta S = \Delta S_L + \Delta S_R = \frac{p_0 V_0}{T_0} \left( -\ln 2 + 3\ln\frac{3}{2} \right) = \frac{p_0 V_0}{T_0} \ln\frac{27}{16} > 0
$$

> [!QUESTION] 例3（真空绝热膨胀）
> 一体积恒定的绝热容器中，被一绝热薄板分为 A、B 两部分，A 部分体积为 $V$，B 部分体积为 $4V$，A 部分盛有 4 mol 理想气体，B 部分为真空．现将薄板移开，求气体膨胀到整个容器后，气体的熵变及前后微观状态数之比．

**解**：此过程为**自由膨胀**（焦耳膨胀）：绝热容器 $Q=0$，真空中膨胀无外力做功 $W=0$．

由热力学第一定律 $\Delta E = Q - W = 0$，理想气体内能只与温度有关，故**温度不变**：$T_f = T_i = T$．

**1. 熵变计算**

真空绝热膨胀为不可逆过程，不能直接使用 $\Delta S = \int \frac{dQ}{T}$，但熵与过程无关，只与初末状态有关．可构造一个可逆等温膨胀过程来计算熵变．

假设一个等温可逆膨胀过程，气体从体积 $V$ 膨胀到 $5V$，则熵变为：

$$
\Delta S = 4R\ln\frac{5V}{V} = 4R\ln 5 \approx 4 \times 8.31 \times 1.609 \approx 53.5 \text{ J/K}
$$

**2. 微观状态数之比**

熵变 $\Delta S = S_f - S_i = k\ln\Omega_f - k\ln\Omega_i = k\ln\frac{\Omega_f}{\Omega_i}$．

$$
\frac{\Omega_f}{\Omega_i} = \exp\left(\frac{\Delta S}{k}\right) = \exp\left(\frac{4R\ln 5}{k}\right)
$$

利用 $R = N_A k$，得：

$$
\frac{\Omega_f}{\Omega_i} = \exp\left(4N_A \ln 5\right) = 5^{4N_A}
$$

# 第11章 振动学基础

## 11.1 简谐振动

- **运动方程**：
  $$
  \frac{d^2x}{dt^2} + \omega^2 x = 0
  $$
  - 解为 $x = A\cos(\omega t + \varphi)$
- **特征量**：
  - **角频率** $\omega$：由系统性质决定．
  - **振幅** $A$：$A = \sqrt{x_0^2 + \left(\frac{v_0}{\omega}\right)^2}$．
  - **初相** $\varphi$：$\tan \varphi = -\frac{v_0}{\omega x_0}$．
- **能量**：
  - 弹性势能 $E_p = \frac{1}{2}kx^2$
  - 动能 $E_k = \frac{1}{2}mv^2$
  - 总能量 $E = \frac{1}{2}kA^2$ 守恒．
- **常见模型**：
  - 弹簧振子 ($\omega = \sqrt{\dfrac{k}{m}}$)
  - 单摆 ($\omega = \sqrt{\dfrac{g}{l}}$)
  - 复摆 ($\omega = \sqrt{\dfrac{mgl}{J}}$)
    - 其中 $J$ 是复摆对挂点的转动惯量．
    - $l$ 是质心到悬挂点的距离．

### 典型例题

> [!QUESTION] 例1（落体粘连）
> 劲度系数为 $k$ 的轻质弹簧上方与质量为 $M$ 的板相连，板上方有质量为 $m$ 的物体从静止落下，起初相距 $h$，(1) 证明物体与板粘在一起后作简谐振动，并求周期 (2) 当物体与板相碰时作为记时起点，写出振动方程．

**解：** (1)取坐标，原点放在受力平衡处．平衡时 $(M+m)g = k(L+l)$

下压 $x$ 时，$F = (M+m)g - k(L+l+x) = -kx$

则

$$
\frac{d^2x}{dt^2} + \frac{k}{M+m}x = 0
$$

故为简谐振动，则

$$
\omega = \sqrt{\frac{k}{M+m}},\qquad T = 2\pi\sqrt{\frac{M+m}{k}}
$$

(2) $t=0$ 时，有

$$
x_0 = -\frac{mg}{k},\quad v_0 = \frac{m\sqrt{2gh}}{M+m}
$$

则

$$
A = \sqrt{x_0^2 + \left(\frac{v_0}{\omega}\right)^2} = \sqrt{\left(\frac{mg}{k}\right)^2 + \frac{2gh m^2}{(M+m)k}}
$$

$$
\tan \varphi = -\frac{v_0}{\omega x_0} = \sqrt{\frac{2kh}{(M+m)g}}
$$

振动方程为 $x = A\cos(\omega t + \varphi)$

> [!QUESTION] 例2（水中物体）
> 一质量为$m$的物体在水中，横截面积为$S$，证明其在水中沿竖直方向的运动是简谐振动，并求其振动周期．

解：平衡时：$\rho g S L = m g$．在 $x$ 位置处，$F = mg - \rho g S (L + x) = - \rho g S x$

即

$$
\begin{gathered}
  \frac{d^2 x}{d t^2} + \frac{\rho g S}{m} x = 0\\[1em]
  \omega = \sqrt{\frac{\rho g S}{m}} = \sqrt{\frac{g}{L}}\\[1em]
  T = 2\pi\sqrt{\frac{L}{g}}
\end{gathered}


$$

> [!QUESTION] 例3（U形管）
> 光滑U形管的截面积为 $S$，管中液体质量为 $m$，密度为 $\rho$，求振荡周期．

解：法①：受力分析．

$x$ 处，$F = -\rho g \cdot 2x \cdot S = -2\rho g S x$

即

$$
\frac{d^2 x}{d t^2} + \frac{2\rho g S}{m} x = 0
$$

$$
\omega = \sqrt{\frac{2\rho g S}{m}}
$$

$$
T = 2\pi\sqrt{\frac{m}{2\rho g S}}
$$

法②：由机械能守恒：$\frac{1}{2}mv^2 + \rho g S x^2 = C$，求导得同样结果．

## 11.2 简谐振动的合成

- **同方向同频率**：合振动为同频率的简谐振动．
  - $A = \sqrt{A_1^2 + A_2^2 + 2A_1A_2\cos(\varphi_2-\varphi_1)}$
    - $\Delta\varphi = 2k\pi$ 时，加强 ($A=A_1+A_2$)
    - $\Delta\varphi = (2k+1)\pi$ 时，减弱 ($A=|A_1-A_2|$)．
- **同方向不同频率**：
  - **拍**：振幅周期性变化
  - **拍频**：$\nu_{\text{拍}} = |\nu_1 - \nu_2|$
- **相互垂直同频率**：合成轨迹为椭圆 (李萨如图形)．
  $$
  \begin{cases}
  x = A_1 \cos(\omega t + \varphi_1) \\
  y = A_2 \cos(\omega t + \varphi_2)
  \end{cases}\implies\frac{x^2}{A_1^2} + \frac{y^2}{A_2^2} - \frac{2xy}{A_1A_2}\cos(\varphi_2-\varphi_1) = \sin^2(\varphi_2-\varphi_1)
  $$

### 典型例题

> [!QUESTION] 例1
> 光滑水平面上两劲度系数分别为 $k_1, k_2$ 弹簧首尾相接，连接质量为 $m$ 的物体．求物体的振动周期．

**解：** 设两弹簧的伸长量分别为 $x_1, x_2$，则 $x = x_1 + x_2$．

由力平衡得 $kx = k_1 x_1 = k_2 x_2$，解得 $x_1 = \frac{k}{k_1}x, x_2 = \frac{k}{k_2}x$．

于是

$$
k = \frac{k_1 k_2}{k_1 + k_2}
$$

那么

$$
\omega = \sqrt{\frac{k}{m}} = \sqrt{\frac{k_1 k_2}{m(k_1 + k_2)}}
$$

> [!QUESTION] 例2
> $O$点的振动方程为 $y = \sqrt{3}A\cos\left(\omega t + \frac{\pi}{2}\right)$由两个振动合成，其中一个振动方程为 $y_1 = A\cos\left(\omega t+\frac{\pi}{3}\right)$，求另一个振动方程．

**解：** $y_2 = y - y_1$

$$
y \longrightarrow \sqrt{3}Ae^{i\frac{\pi}{2}},
\qquad
y_1 \longrightarrow Ae^{i\frac{\pi}{3}}
$$

在复平面**画图**易得

$$
\sqrt{3}Ae^{i\frac{\pi}{2}} - Ae^{i\frac{\pi}{3}} = Ae^{i\frac{2\pi}{3}}\;\longrightarrow\; y_2 = A\cos\left(\omega t + \frac{2\pi}{3}\right)
$$

---

# 第12章 波动学基础

## 12.1 平面简谐波

- 简谐波：简谐振动沿空间传播形成的波动．
  - 波速 $u$：波前传播的速度．
    - $u = \dfrac{\lambda}{T} = \lambda\nu$．
  - 波长 $\lambda$：相邻两个同相位点的距离．
  - 周期 $T$：相邻两个同相位点的振动周期．
    - 频率 $\nu = \dfrac{1}{T}$．
- **波函数** ：描述位置 $x$ 处时间 $t$ 的振动情况．
  - $$
    y(x,t) = A\cos[\omega(t - \frac{x}{u}) + \varphi] = A\cos[\omega t - kx + \varphi]
    $$
    - 角波数 $k = \dfrac{2\pi}{\lambda}$
- **波速**：取决于介质性质．
  - 固体纵波 $u = \sqrt{\frac{E}{\rho}}$，横波 $u = \sqrt{\frac{G}{\rho}}$
  - 绳波 $u = \sqrt{\frac{T}{\mu}}$．

### 典型例题

> [!QUESTION] 例1
> 已知 $y=0.05 \cos (100 \pi t - 5x)\;(\mathrm{SI})$，求 $A, T, u, \lambda$．

**解：** 对比标准式 $y = A\cos(\omega t - kx)$

$A=0.05\text{m},\;\omega=100\pi,\;T = \frac{2\pi}{\omega}=0.02\,\text{s}$

$k=5$，$\lambda=\frac{2\pi}{k} = \frac{2\pi}{5} \approx 1.26\,\text{m}$，$u=\frac{\lambda}{T} \approx 63\,\text{m/s}$．

> [!QUESTION] 例2
> 已知波沿 $x$ 正向传播，波速为 $u$，$x=x_0$ 处振动方程为 $y\Big|_{x_0}=A\cos(\omega t+\varphi)$，写出波函数．

**解：** 任意点 $x$ 的振动落后于 $x_0$ 点的时间为 $\Delta t = \dfrac{x-x_0}{u}$

波函数为

$$
y = A \cos\left[\omega\left(t - \frac{x-x_0}{u}\right) + \varphi\right]
$$

## 12.2 波的传播与能量

- **惠更斯原理**：波前上每点都是子波源．
- **波的能量**：
  - $$
    \mathrm{d}E_k = \mathrm{d}E_p = \frac{1}{2}(\rho \mathrm{d}V)A^2\omega^2\sin^2\omega(t - \frac{x}{u})
    $$
- **能量密度** ：单位介质体积内的能量．
  - $$
    w = \rho A^2\omega^2\sin^2\omega(t - \frac{x}{u})
    $$
  - **平均能量密度** ：
    $$
    \bar{w} = \frac{1}{2}\rho A^2\omega^2
    $$
    - $\rho$ ：介质密度
- 能流：单位时间通过某个截面的能量．
  - $P = \bar{w}\bm{S}\cdot \bm{u} = IS$
- **能流密度 (波强)** ：$I = \bar{w}u$

### 典型例题

> [!QUESTION] 例1(球面波振幅)
> 球面波在无吸收的理想媒质中传播，求振幅随距离的变化．

**解：** 由能量守恒，$I_1 \cdot S_1 = I_2 \cdot S_2$，即 $I_1 r_1^2 = I_2 r_2^2$

于是

$$
\frac{A_1^2}{A_2^2} = \frac{r_2^2}{r_1^2} \implies A \propto \frac{1}{r}
$$

假设 $r=1$ 处振幅为 $C$，则球面波函数为

$$
y = \frac{C}{r} \cos\left[\omega\left(t - \frac{r}{u}\right) + \varphi\right]
$$

## 12.3 波的干涉与驻波

- **干涉** ：两列相干波（**频率、振动方向相同**）叠加，**相位差恒定**为$\Delta\varphi_0$，到$P$点的距离差为$\Delta r$
  - 在$P$点的相位差
    $$
    \Delta\varphi = \Delta\varphi_0 - \frac{2\pi}{\lambda}\Delta r
    $$
  - 合振幅$A = \sqrt{A_1^2 + A_2^2 + 2A_1A_2\cos\Delta\varphi}$
    - 当 $\Delta\varphi = 2k\pi$ 时加强，称为振动**增强点**（相长干涉），$A=A_1+A_2$．
    - 当 $\Delta\varphi = (2k+1)\pi$ 时减弱，称为振动**减弱点**（相消干涉），$A=|A_1-A_2|$．

    在两列波源连线上，振动增强（减弱）点之间的距离为 $\dfrac{\lambda}{2}$．

- **驻波**：两列**振幅相同**的相干波**相向**传播叠加形成．
  - 波函数：

    $$
    y = (2A\cos \frac{2\pi x}{\lambda}) \cos \omega t
    $$

  - **波腹**：$x = k \frac{\lambda}{2}$
  - **波节**：$x = (2k+1)\frac{\lambda}{4}$．
  - **半波损失**：波从**波疏**介质射向**波密**介质反射时，相位突变 $\pi$．

### 典型例题

> [!QUESTION] 例1（干涉增强点）
> 设两相干波源 $S_1, S_2$, $l=10\text{m}$, $A_1=A_2=0.02\text{m}$, $\nu=5\text{Hz}$, $\Phi_{10}=\Phi_{20}=0$, $u=10\text{m/s}$．
>
> (1) 求连线上加强点位置及合振幅；(2) 延长线上振动情况；(3)能否改变 $l$ 使延长线上合振动减弱？

**解：**(1)$\lambda = \dfrac{u}{\nu} = 2\text{m}$，加强点：$|l-x-x| = k\lambda$，即 $x = 5 \pm k$，$k=0,1,2,3,4,5$．

加强点位于 $x=0,1,2,3,4,5,6,7,8,9,10$ (m)．振幅 $A=0.04\text{m}$．

(2)延长线上，$|r_1-r_2| = l = 5\lambda$，故始终加强．

(3)将 $l$ 改成 $(2k+1)\frac{\lambda}{2}$，即可．

> [!QUESTION] 例2（极大值数目）
> $S_1, S_2$ 相干扰源，$l = 10\text{m}$，相位相同，$\lambda = 2\text{m}$．
>
> (1) 求在过$S_2$且垂直于$S_1S_2$的直线上离 $S_2$ 最近的减弱位置．(2) 一检测器绕这两个波源转一个完整圆周，最多可测得多少个极大值．

**解：**
(1)减弱条件 $r_1 - r_2 = (2k+1)\frac{\lambda}{2}$ 与 $0\le r_1 - r_2 \le l \implies 0 \le k \le 4$

由几何关系 $r_1^2 = r_2^2 + l^2$，取 $k=4$ 得最近处减弱点，解得 $r_2 = \frac{19}{18} \text{ m}$．

(2)连线上增强点对应 $k$ 可取 $-4 \le k \le 4$，共9个值，每个对应双曲线一支，每支与圆周有两个交点，故在圆周上可检测18个．延长线上总有$|r_1-r_2| = l = k\lambda$，故有2个增强点．共可检测20个极大值．

> [!QUESTION] 例3（驻波）
> 已知: 原点处波源 $y_0 = A \cos \omega t$，在 $x = L =\frac{5\lambda}{2}$ 处有一波密媒质反射壁．求:
>
> (1) $x > 0$ 处的入射波、反射波及合成波方程？并讨论干涉情况；(2) $x<0$ 处的入射波、反射波及合成波方程？并讨论干涉情况．

**解：** 入射波 $y_i = A \cos \omega (t - \frac{x}{u})$．
反射波：到反射壁再返回，路程为 $2L-x$，且有半波损失．

$$
 y_r = A \cos \left[\omega \left(t - \frac{2L-x}{u}\right) - \pi\right] = -A \cos \omega \left(t + \frac{x}{u}\right)
$$

合成波：

$$
 y = y_i + y_r = -2A\sin \omega t \sin \frac{-\omega x}{u} = 2A\cos \left(\omega t - \frac{\pi}{2}\right)\cos \left(\frac{2\pi}{\lambda}x - \frac{\pi}{2}\right)
$$

波腹：$\dfrac{2\pi}{\lambda}x - \frac{\pi}{2} = k\pi \implies x = (k+\frac{1}{2})\frac{\lambda}{2},\; k = 0, 1, 2, 3, 4$

波节：$\dfrac{2\pi}{\lambda}x - \frac{\pi}{2} = (2k+1)\frac{\pi}{2} \implies x = (k+1)\frac{\lambda}{2},\; k = 0, 1, 2, 3, 4$

(2) $x < 0$ 处：$y_i = A \cos \omega (t - \frac{-x}{u})$．

$$
 y_r = A \cos \left[\omega \left(t - \frac{2L - x}{u}\right) - \pi\right] = A \cos \left[\omega \left(t + \frac{x}{u}\right) - \pi\right]
$$

则 $y = y_i + y_r = 0$，此时干涉静止．

> [!QUESTION] 例4
> 一平面简谐波沿 $x$ 轴正向传播，$x=\dfrac{3\lambda}{4}$ 处为波密媒质界面，与$x$轴交点为$P$．$D(\dfrac{7\lambda}{12}, 0)$．在 $t=0$ 时，$O$ 处质点的合振动是经过平衡位置向负方向运动．求 $D$ 点处入射波与反射波的合振动方程．

**解：**

$$
y_i = A \cos \omega \left[\omega \left(t - \frac{x}{u}\right)+\varphi_0\right]
$$

又$t=0$时，$O$处质点的合振动是经过平衡位置向负方向运动，说明 $\varphi_0 = \dfrac{\pi}{2}$．

反射波：

$$
y_r = A \cos \left[\omega \left(t - \frac{2\cdot \frac{3\lambda}{4} - x}{u}\right) + \frac{\pi}{2} - \pi\right] = A \cos \left[\omega \left(t + \frac{x}{u}\right) + \frac{\pi}{2}\right]
$$

合成波：

$$
y = y_i + y_r = 2A \cos(kx) \cos\left(\omega t + \frac{\pi}{2}\right)
$$

带入 $D$ 点坐标，$k = \dfrac{2\pi}{\lambda}$，得

$$
y_D = 2A \cos\left(\frac{7\pi}{6}\right) \cos\left(\omega t + \frac{\pi}{2}\right) = \sqrt{3}A \cos\left(\omega t - \frac{\pi}{2}\right)
$$

## 12.4 多普勒效应

- **多普勒效应**：波源（S）与观察者（R）相对运动引起的频率变化．
  - 观察者靠近波源，频率增大；远离波源，频率减小．
  - 波源靠近观察者，频率增大；远离观察者，频率减小．
  - 一般形式：取靠近波源和观察者的速度为正，远离的为负．

    $$
    \nu_R = \frac{u + v_R}{u - v_S} \nu_S
    $$

### 典型例题

> [!QUESTION] 例1（监测车速）
> 固定波源发出频率 $\nu = 100 \mathrm{~kHz}$ 的超声波，汽车向波源行驶，与波源安装在一起的接收器收到汽车反射波频率 $\nu'' = 110 \text{~kHz}$．声速 $u = 330 \text{~m/s}$，求车速．

**解：** 汽车接收：$\nu' = \nu \dfrac{u + v_{\text{车}}}{u}$，反射后接收器接收：$\nu'' = \nu' \dfrac{u}{u - v_{\text{车}}}$．

联立得：

$$
 \nu'' = \nu \frac{u + v_{\text{车}}}{u - v_{\text{车}}}
$$

代入得 $v_{\text{车}} = 15.7 \text{m/s}$．

> [!QUESTION] 例2（测飞机高度）
> 飞机速度 $v_s = 200 \text{~m/s}$，发出频率 $\nu_0 = 2000 \text{~Hz}$ 的声波．越过观察者上空时，$4\,\mathrm{s}$ 内频率由 $\nu_1 = 2400 \text{~Hz}$ 降为 $\nu_2 = 1600 \text{~Hz}$．声速 $u = 330 \text{~m/s}$．求飞行高度 $h$．

**解：** 设飞机$4\,\mathrm{s}$ 内飞行距离为 $AB$，观察者为$O$，$\angle OAB = \alpha,\;\angle OBA = \beta$，则 $h = \dfrac{\overline{AB}}{\cot \alpha + \cot \beta}$．

$$
v_{AO} = v_s \cos \alpha,\quad v_{OB} = v_s \cos \beta
$$

于是

$$
\nu_1 = \nu_0 \frac{u}{u - v_{AO}} = \nu_0 \frac{u}{u - v_s \cos \alpha}
$$

$$
\nu_2 = \nu_0 \frac{u}{u + v_{OB}} = \nu_0 \frac{u}{u + v_s \cos \beta}
$$

联立解得

$$
\begin{cases}
\cos \alpha = 0.275\\
\cos \beta = 0.413
\end{cases}\quad
\implies\quad h = 1.08 \times 10^3 \text{m}
$$

---

# 第13章 光学

## 13.1 几何光学

- **Snell 定律**：
  $$
  n_1\sin i = n_2\sin r
  $$
- **光程**：
  $$
  L = \sum n_i l_i
  $$
  其中折射率 $n_i=\frac{c}{v_i}$，$l_i$ 为光在介质中传播的距离．
  - **费马原理**：光沿光程为极值的路径传播．
- **全反射临界角** $i_c = \arcsin(\frac{n_2}{n_1})$
- 物与像
  - 物：入射光线的交点
    - 实物：入射光线发散，交点在物体所在侧
    - 虚物：入射光线汇聚，交点在物体另一侧
  - 像：出射光线的交点
    - 实像：出射光线汇聚，交点在物体另一侧
    - 虚像：出射光线发散，交点在物体所在侧
  - 共轭点：物点与像点互为共轭点
- 傍轴物点在球面镜、透镜中的成像规律：
  以顶点 $O$ 为分界点，入射光线自左向右，则当物点、像点、焦点和曲率中心在顶点右则时，物距、像距、焦距和曲率半径均为正；反之，在左侧则为负。
  - 物点一侧到球面镜顶点 $O$ 的距离为正
    ![单球面镜傍轴反射](13.1-1.png)
    $$
    \frac{1}{p} + \frac{1}{q} = \frac{2}{r} = \frac{1}{f}
    $$
    - 平行主轴光线经球面镜反射后，交于焦点，焦距 $f = \dfrac{r}{2}$．
  - 物点一侧到透镜顶点 $O$ 的距离为负（$s<0$）
    ![单透镜傍轴折射](13.1-2.jpg)
    $$
    \frac{n_2}{s'}-\frac{n_1}{s} = \frac{n_2 - n_1}{r}
    $$
    - $s=\infty$ 的共轭点为像方焦点；$s'=\infty$ 的共轭点为物方焦点．
      $$
      f' = \frac{n_2}{n_2 - n_1}r,\quad f = \frac{-n_1}{n_2 - n_1}r \quad\implies\quad \frac{f}{f'} = -\frac{n_1}{n_2}
      $$
    - 高斯物像公式
      $$
      \frac{f}{s} + \frac{f'}{s'} = 1
      $$
    - 牛顿物像公式：$-s=-x-f,\;s'=x'+f'$，则
      $$
      xx' = ff'
      $$
    - 光在平面上的折射，可以认为 $r\to\infty$，则
      $$
      \frac{n_2}{s'}-\frac{n_1}{s} = 0 \implies s'=\frac{n_2}{n_1}s
      $$
- 放大率：
  - 横向（垂轴）放大率：物高与像高之比
    - 单球面镜：$\beta = \frac{h_2}{h_1} = -\frac{s'n_1}{sn_2}$
- 薄透镜：凸透镜或凹透镜的厚度远小于其曲率半径
  ![薄透镜](13.1-3.jpg)
  - 空气中 $n_1 = n_2 = 1$，则
    $$
    \frac{1}{s'} - \frac{1}{s} = (n-1)\left(\frac{1}{r_1}-\frac{1}{r_2}\right) = -\frac{1}{f} = \frac{1}{f'} \implies \frac{f}{s} + \frac{f'}{s'} = 1
    $$
  - 横向放大率：为负则表示像倒立
    $$
    \beta = \frac{h_2}{h_1} = \frac{n_1s'}{n_2s} \xlongequal{\text{空气中}} \frac{s'}{s}
    $$

## 13.2 光的干涉

- **相干条件**：
  1. 频率相同
  2. 振动方向平行（存在相互平行的振动分量）
  3. 相位差恒定

- 干涉加强和减弱条件：$k = 0, 1, 2, \dots$
  - 加强：相位差 $\Delta\varphi = 2k\pi$，光程差 $\Delta r = k\lambda$
  - 减弱：相位差 $\Delta\varphi = (2k+1)\pi$，光程差 $\Delta r = (2k+1)\frac{\lambda}{2}$
- **杨氏双缝干涉**：
  ![杨氏双缝干涉](13.2-1.png)
  - 条纹位置：

    $$
    x = \pm k\frac{D}{d}\lambda \text{ (明)}, \quad k\in \mathbb{N}\qquad \pm(2k-1)\frac{D}{2d}\lambda \text{ (暗)}, \quad k\in \mathbb{N}^+
    $$

  - 条纹间距：

    $$
    \Delta x = \frac{D}{d}\lambda
    $$

- **薄膜干涉**
  - 平行平面薄膜干涉：
    ![平行平面薄膜的干涉](13.2-2.png)
    - 反射相干光程差：
      $$
      \Delta r = 2e\sqrt{n_2^2 - n_1^2\sin^2 i} + \frac{\lambda}{2}=\begin{cases}
      k\lambda & \text{加强，亮纹},\; k=1,2,\dots \\
      (2k+1)\frac{\lambda}{2} & \text{减弱，暗纹},\; k=0,1,2,\dots
      \end{cases}
      $$
    - 透射相干光程差：
      $$
      \Delta r = 2e\sqrt{n_2^2 - n_1^2\sin^2 i} =\begin{cases}
      k\lambda & \text{加强，亮纹},\; k=1,2,\dots \\
      (2k+1)\frac{\lambda}{2} & \text{减弱，暗纹},\; k=0,1,2,\dots
      \end{cases}
      $$
    - 增透膜和减反射膜：
      - 增透膜：反射干涉减弱，透射干涉加强
      - 减反射膜：反射干涉加强，透射干涉减弱
  - 等倾干涉：
    ![等倾干涉](13.2-3.jpg)
    $$
    \Delta r = 2e\sqrt{n_2^2 - n_1^2\sin^2 i} + \frac{\lambda}{2} =\begin{cases} k\lambda, &\text{亮},\; k=1,2,\dots \\
    (2k+1)\frac{\lambda}{2} &\text{暗},\; k=0,1,2,\dots
    \end{cases}
    $$
    光程差取决于入射角 $i$，故干涉条纹为同心圆．
    - 第 $k$ 级亮纹半径：$r_k = f\tan i_k$
      膜厚度 $e$ 增大，$i_k$ 减小，亮纹向内移动，更密集。
  - **等厚干涉**：
    ![等厚干涉](13.2-4.png)
    $$
    \Delta r = 2ne + \frac{\lambda}{2} =\begin{cases} k\lambda, &\text{亮},\; k=1,2,\dots \\
    (2k+1)\frac{\lambda}{2} &\text{暗},\; k=0,1,2,\dots
    \end{cases}
    $$
    光程差取决于膜厚 $e$，故干涉条纹为平行条纹．
    - **牛顿环**：
      ![牛顿环原理图](13.2-5.png)
      $$
      \Delta r = 2ne + \frac{\lambda}{2} =\begin{cases} k\lambda, &\text{亮},\; k=1,2,\dots \\
      (2k+1)\frac{\lambda}{2} &\text{暗},\; k=0,1,2,\dots
      \end{cases}
      $$
      - 明暗环半径：
        $$
        \begin{align*}
          r_k &= \sqrt{\frac{(2k-1)\lambda R}{2n}},&k&=1,2,\dots\\[1em]
          r_k &= \sqrt{\frac{k\lambda R}{n}},&k&=0,1,2,\dots
        \end{align*}
        $$

### 典型例题

> [!QUESTION] 例1
> 在杨氏双缝干涉实验中，$\lambda = 550\text{nm}, d = 0.2\text{mm}, D = 2\text{m}$，求
>
> （1）中央明纹两侧的两条第 10 级明纹中心的间距；
>
> （2）若用一厚度为 $e=6.6 \mu\text{m}$，折射率为 $n=1.58$ 的云母片覆盖一条缝，零级明纹移动到原来第几级明纹位置？
>
> （3）若将装置放入液体中，观察到原第三级明纹位置处恰是第四级明纹位置，求液体折射率．

**解**：(1) $\Delta x = \dfrac{D}{d}\lambda$，两条第 10 级明纹间距为 $2\times 10\Delta x = 0.11\text{ m}$．

(2) 设 $S_1$ 覆盖云母片后，光程为 $(n-1)e+r_1$，$S_2$ 光程为 $r_2$，则

$$
\begin{cases}
  r_2 - r_1 = k\lambda \\
  (n-1)e + r_1 - r_2 = 0
\end{cases} \implies k = \frac{(n-1)e}{\lambda} \approx 7
$$

(3) $\lambda' = \dfrac{\lambda}{n}$，则

$$
\frac{3D}{d}\lambda = \frac{4D}{d}\lambda' \implies n = \frac{4}{3}
$$

> [!QUESTION] 例2
> $\text{MgF}_2(n=1.38)$，使 $\lambda=550\text{nm}$ 反射最小，求最小厚度．

**解**：垂直入射，$i=0$，反射干涉减弱条件：

$$
 2ne = (2k+1)\frac{\lambda}{2}
$$

取 $k=0$，得 $e = \lambda/(4n) = 99.6\text{ nm}$．

> [!QUESTION] 例3
> 用波长 $\lambda=500\text{nm}$ 的单色光照射一肥皂膜，在与膜面成 $60^\circ$ 的方向上观察到反射光最亮。已知 $\text{n}_{\text{肥皂}}=1.33$，求肥皂膜最小厚度，若垂直观察，波长为多少使得反射的可见光最亮？

**解**：光自空气入射至肥皂膜，前表面（空气→肥皂，光疏→光密）有半波损失，后表面（肥皂→空气，光疏→光密）无半波损失，净半波损失为 $\lambda/2$．

"与膜面成 $60^\circ$" 即入射角 $i = 90^\circ - 60^\circ = 30^\circ$，$\sin i = 0.5$．

**反射**相干光程差：

$$
\Delta = 2e\sqrt{n^2 - \sin^2 i} + \frac{\lambda}{2} = \left(k - \frac{1}{2}\right)\lambda
$$

取 $k=1$ 得最小厚度：

$$
e_{\min} = \frac{\lambda}{4\sqrt{n^2 - \sin^2 i}} \approx 101.4\text{ nm}
$$

**垂直**观察时 $i=0$，光程差 $\Delta = 2en + \lambda'/2$，加强条件：

$$
2en = \left(k - \frac{1}{2}\right)\lambda'
$$

取 $k=1$，代入 $e_{\min}$：

$$
\lambda' = \frac{2e_{\min}n}{1/2} \approx 539.6\text{ nm}
$$

当 $k > 1$ 时，波长小于可见光范围。

> [!QUESTION] 例4
> 在迈克耳孙干涉仪的两臂中，分别插入 $l=10\text{ cm}$ 的玻璃管，其中一个抽成真空，另一个充满压强为 $p=1.013\times 10^5\text{ Pa}$ 的空气。设光波长 $\lambda=546\text{ nm}$，实验时，向真空玻璃管中充入空气，直到压强为 $p$，观察到干涉条纹移动了 $N=107.2$ 条。求空气的折射率．

**解**：

$$
\Delta r = 2l(n-1) = N\lambda \implies n = \frac{N\lambda}{2l} + 1 \approx 1.000292
$$

## 13.3 光的衍射

- **惠更斯-菲涅耳原理**：波前上每点都是子波源．
- **单缝夫琅禾费衍射**：$\overline{OQ} = x = f\tan\theta \approx f\sin\theta$：
  ![单缝衍射](13.3-1.png)

  $$
  \begin{cases}
    a\sin\theta = 0, &\text{中央明纹}\\
    a\sin\theta = k\lambda, &\text{暗纹},\; k=1,2,\dots\\
    a\sin\theta = (k+\frac{1}{2})\lambda, &\text{明纹},\; k=1,2,\dots
  \end{cases}
  $$
  - 中央明纹角宽度 $2\lambda/a$，线宽度 $2f\lambda/a$．

- **光栅衍射**：
  - **光栅方程**：$a$ 为缝宽，$b$ 为缝间距，衍射角 $\theta$：

  $$
  d\sin\theta = \pm k\lambda,\text{明纹}, \quad k=1,2,\dots
  $$

  $d=a+b$ 为光栅常数．
  - **缺级**：若干涉加强 $d\sin \theta = k\lambda$，衍射暗纹 $a\sin \theta = k'\lambda$，则该级缺失
    $$
    k = \frac{d}{a}k',\quad k' = 1,2,\dots
    $$

- **圆孔衍射与瑞利判据**：
  ![夫琅禾费圆孔衍射](13.3-2.png)
  - 艾里斑半角宽：

    $$
    \theta \approx \frac{d/2}{f} = 1.22\frac{\lambda}{D}
    $$

    $d$: 艾里斑直径；$\lambda$: 波长

  - 瑞利判据：两点光源的最小分辨角 $\theta_0$ 为一光源的艾里斑中心到另一光源的第一暗纹位置的角度．
    - 最小分辨角：

      $$
      \theta_0 = 1.22\frac{\lambda}{D}
      $$

    - 分辨率：

      $$
      R = \frac{1}{\theta_0} = \frac{D}{1.22\lambda}
      $$

- **X 射线衍射 (布拉格条件)**：相邻两个晶面反射的两 X 射线干涉加强的条件
  ![X 射线衍射](13.3-3.png)
  $$
  2d\sin\theta = k\lambda,\quad k = 0,1,2,\dots
  $$

### 典型例题

> [!QUESTION] 例1
> 用波长 $\lambda=589.3\text{ nm}$ 的钠黄光垂直照射到宽度 $a=0.20\text{ mm}$ 的单缝上，在狭缝后放置一个焦距为 $f=0.4\text{ m}$ 的透镜，则在透镜焦平面上出现衍生条纹，求：（1）中央明纹宽度；（2）第一暗纹到第二级暗纹的距离．

**解**：暗纹条件：

$$
a\sin\theta = \pm k\lambda, \quad k=1,2,3,\dots
$$

由于衍射角很小，有 $\sin\theta \approx \tan\theta = \dfrac{x}{f}$，故第 $k$ 级暗纹到中心的距离为：

$$
x_k = \frac{k f\lambda}{a}
$$

（1）中央明纹宽度为 ±1 级暗纹之间的距离：

$$
\Delta x_0 = 2x_1 = \frac{2f\lambda}{a}
$$

代入数据：

$$
\Delta x_0 = \frac{2 \times 0.4 \times 589.3\times10^{-9}}{0.20\times10^{-3}} = 2.36\times10^{-3}\ \text{m} \approx 2.36\ \text{mm}
$$

（2）第一暗纹到第二级暗纹的距离

$$
\Delta x = x_2 - x_1 = \frac{f\lambda}{a}
$$

代入数据：

$$
\Delta x = \frac{0.4 \times 589.3\times10^{-9}}{0.20\times10^{-3}} = 1.18\times10^{-3}\ \text{m} \approx 1.18\ \text{mm}
$$

> [!QUESTION] 例2
> 利用波长为 $\lambda = 0.59\,\mu\text{m}$ 的平行光照射光栅，已知光栅 $500\text{ 条/mm}$，狭缝宽度 $a = 1\times 10^{-3}\text{ mm}$。试求:
>
> （1）平行光垂直入射时，最多能观察到第几级光谱线？实际观察到几条光谱线？
>
> （2）平行光与光栅法线呈夹角 $\varphi = 30^\circ$ 时入射，如图所示，最多能观察到第几级谱线？

**解**：（1）光栅常数 $d = \dfrac{1}{500\text{ mm}^{-1}} = 2\times 10^{-6}\text{ m}$。由光栅方程：

$$
d\sin\theta = k\lambda \implies k_{\max} = \frac{d}{\lambda} = 3.4 \approx 3
$$

又由于缺级条件

$$
k = \frac{d}{a}k' = 2k',\quad k'=1,2,3 \implies k = 2
$$

因此，实际观察到的主极大条纹为第 0 级、第 $\pm1$ 级和第 $\pm3$ 级，共5条。

（2）平行光斜射时：$ d(\sin\theta + \sin\varphi) = k\lambda$，则 $k_{\max} = \dfrac{d(\pm 1+\sin\varphi)}{\lambda} \approx 3.4\times(\frac12\pm1)$

![](13.3-exa-1.png)

所以当以 $\varphi=30^\circ$ 入射时，最大能观察到的次级为即可能到的光谱线 最高级次为 5。屏上能观察到的主极大条纹为 $k = 5,3,1,0,-1$ 共 5 条（此时，0级明条纹不在对称中心轴位置）。

> [!QUESTION] 例3
> 设人眼在正常照度下的瞳孔直径约为 $3\text{ mm}$，而在可见光中，人眼最敏感的波长为 $550\text{ nm}$， 问（1）人眼的最小分辨角有多大？（2）若物体放在距人眼 $25\text{ cm}$（明视距离）处，则两物点间距为多大时才能被分辨？

**解**：（1）由瑞利判据：

$$
\theta_0 = 1.22\frac{\lambda}{D} = 1.22 \frac{550\times10^{-9}}{3\times10^{-3}} \approx 2.24\times10^{-4}\text{ rad}
$$

（2）两物点间距

$$
l = L\tan\theta_0 \approx L\theta_0 = 25\times10^{-2}\times2.24\times10^{-4} = 0.056\text{ mm}
$$

## 13.4 光的偏振

- **自然光与偏振光**：自然光可分解为两独立、等幅、无固定相位差的垂直分量．
- **马吕斯定律**：
  ![马吕斯定律示意图](13.4-1.png)
  $$
  I = I_0 \cos^2\alpha
  $$
- **布儒斯特定律**：当 $\tan i_B = n_2/n_1$ 时，反射光为完全偏振光，$i_B + \gamma = 90^\circ$．
  ![反射光偏振](13.4-2.png)
  $i_B$ 称为布儒斯特角或起偏角．
- **双折射**：$o$ 光服从折射定律，$e$ 光不服从，皆为线偏振光．
  ![双折射现象](13.4-3.png)
  - 光轴：当光线沿这光轴方向传播时不发生双折射现象
  - 原理：$o$ 光在晶体各方向传播速度相同，$e$ 光在不同方向传播速度不同．两者在光轴方向上速度相同
- **波片**：表面与光轴平行的双折射晶体片，厚度为 $e$，可使 $o$ 光与 $e$ 光产生相位差
  - 四分之一波片：产生 $\pi/2$ 奇倍数的相位差．
  - 二分之一波片（半波片）：产生 $\pi$ 奇倍数的相位差．

### 典型例题

> [!QUESTION] 例1
> 已知自然光通过两个偏振化方向相交 60° 的偏振片， 透射光强为 $I_1$，今在这两偏振片之间再插入另一偏振片，它的偏振化方向与前两个偏振片的偏振化方向均夹 30° 角，则透射光强为多少？

**解**：设自然光强为 $I_{\text{nat}}$．

在第一个偏振片后，自然光的强度变为 $\frac{I_{\text{nat}}}{2}$．

在第二个偏振片后，自然光的强度变为 $\frac{I_{\text{nat}}}{2}\cos^2 60^\circ = \frac{I_{\text{nat}}}{8}$．

于是有

$$
I_1 = \frac18 I_{\text{nat}}
$$

同理，若在两偏振片之间插入另一偏振片，则透射光强为

$$
I_2 = I_{\text{nat}} \cdot \frac12 \cos^2 30^\circ \cdot \cos^2 30^\circ = \frac{9}{32} I_{\text{nat}} = \frac{9}{4} I_1
$$

> [!QUESTION] 例2
> 如图所示，自然光由空气入射到折射率为 $n_2=1.33$ 的水面上，入射角为 $i_1$ 时，使反射光成为完全偏振光。现有一块玻璃浸入水中，其折射率为 $n_3=1.50$。若使由玻璃表面反射的光也成为完全线偏振光，求水面与玻璃之间的夹角。
>
> ![例2](13.4-exa-2.png)

**解**：由布儒斯特定律，反射光完全偏振时，入射角与折射角互余：$i_1 + r = 90^\circ$。又由 snell 定律：

$$
n_1\sin i_1 = n_2 \sin r \implies \tan r = \frac{n_1}{n_2} = \frac{1}{1.33} \approx 0.752
$$

因此，$r \approx 36.0^\circ 56'$。

对于玻璃表面，同样有：

$$
\tan i' = \frac{n_3}{n_2} = \frac{1.50}{1.33} \approx 1.128
$$

也即 $i' \approx 48.4^\circ26'$。由几何关系 $i'= \theta + r$ 解得：

$$
\theta = i' - r \approx 11^\circ30'
$$

---

# 第14章 量子物理

## 14.1 黑体辐射与普朗克量子化假设

- **热辐射**：物体因温度而发出的电磁辐射．
  - 单色辐出度 $M_\lambda(T)$：单位面积内发出的波长在 $\lambda$ 到 $\lambda + d\lambda$ 之间的辐射功率．
  - **辐出度** $M(T)$：单位面积内发出的辐射功率．
- **黑体**：吸收率 $\alpha=1$ 的理想模型．空腔小孔可视为黑体．
- **基本定律**：$T$ 为黑体温度
  - **斯特藩-玻尔兹曼定律**：

  $$
  M(T) = \int_0^\infty M_\lambda(T)\,d\lambda = \sigma T^4
  $$

  $\sigma = 5.670 \times 10^{-8} \mathrm{W \cdot m^{-2} \cdot K^{-4}}$

- **维恩位移定律**：$\lambda_m$ 为辐出度最大值对应的波长

  $$
  \lambda_m T = b
  $$

  $b = 2.898 \times 10^{-3} \mathrm{m \cdot K}$

- **普朗克量子假设**：谐振子能量量子化：

  $$
  \varepsilon_n = nh\nu
  $$

- **普朗克黑体辐射定律**：

  $$
  M_\lambda(T) = \frac{2\pi h c^2}{\lambda^5} \frac{1}{{\rm e}^\frac{hc}{\lambda k T} - 1}
  $$

### 典型例题

> [!QUESTION] 例1
> 太阳常量 $I_0 = 1.35 \text{ kW/m}^2$，试估计太阳表面温度。

**解**：太阳单位时间辐射能量为

$$
4\pi R^2 M_0(T) = 4\pi r^2 I_0 \implies M_0(T) = \frac{r^2}{R^2} I_0
$$

由 $M_0(T) = \sigma T^4$、日地距离 $r = 1.496 \times 10^{11}\text{ m}$、太阳半径 $R = 6.96 \times 10^8\text{ m}$，得

$$
T = \left(\frac{r^2 I_0}{\sigma R^2}\right)^\tfrac14 \approx 5.76 \times 10^3\text{ K}
$$

## 14.2 光电效应与光子理论

- 光电效应：光照射到金属表面时，金属表面的电子吸收光子能量而逸出的现象。
  - 频率限制：只有当入射光频率 $\nu$ 大于某一临界频率 $\nu_0$ 时，才会发生光电效应．
  - **瞬时性**：一个光子只能使一个电子逸出，光电效应是瞬时发生的．
- **光电效应方程**：逸出功 $A_0$ 为金属表面逸出电子所需的最小能量

  $$
  h\nu = \frac{1}{2}mv_m^2 + A_0
  $$
  - **截止电压** $U_0 = \dfrac{h}{e}\nu - \dfrac{A_0}{e}$
  - **红限** $\nu_0 = \dfrac{A_0}{h}$

- **光的波粒二象性**：
  - 光子能量 $\varepsilon = h\nu$
  - 动量 $p = \dfrac{h}{\lambda}$

### 典型例题

> [!QUESTION] 例1
> 铝的逸出功 $A_0 = 4.2\text{ eV}$，今用波长 $\lambda = 200 \text{ nm}$ 的紫外光照射铝表面，求（1）光电子最大动能；（2）截止电压；（3）红限波长．

**解**：（1）

$$
E_{k,\max} = \frac12mv_m^2 = h\nu - A_0 = 3.23 \times 10^{-19}\text{ J}
$$

（2）截止电压：

$$
U_0 = \frac{h}{e}\nu - \frac{A_0}{e} = 2.02 \text{V}
$$

（3）红限波长：

$$
\lambda_0 = \frac{hc}{A_0} = 2.96 \times 10^{-7} \text{m}
$$

> [!QUESTION] 例2
> 两等能光子转化为正负电子对，求光子最大波长．

**解**：$2h\nu \ge 2m_e c^2$，得：

$$
\lambda \le \frac{h}{m_e c} = 2.426\times 10^{-12} \text{m}
$$

## 14.3 康普顿效应

- **康普顿效应**：X 射线射入电子，发生散射，散射光波长变长，称为康普顿效应．

  $$
  \Delta\lambda = \lambda_C (1 - \cos\theta)
  $$

  $\lambda_C = 2.426 \times 10^{-12} \text{m}$

### 典型例题

> [!QUESTION] 例
> 波长 $\lambda_0 = 10^{-10}\text{ m}$ 的 X 射线与静止自由电子弹性碰撞，散射角为 $\theta = 90^\circ$，求
>
> （1）散射光波长的变化量 $\Delta\lambda$；（2）反冲电子动能；（3）光子损失的能量。

**解**：（1）$\Delta\lambda = \lambda_C(1 - \cos\theta) = 2.426\times10^{-12}\text{ m}$

（2）（3）由能量守恒：

$$
\Delta E = E_k = mc^2-m_0c^2 = \frac{hc}{\lambda_0} - \frac{hc}{\lambda_0 + \Delta\lambda} = 295 \text{ eV}
$$

## 14.4 氢原子光谱与玻尔理论

- **里德伯公式**：波数

  $$
  \tilde{\nu} = \frac{1}{\lambda} = R(\frac{1}{n_f^2} - \frac{1}{n_i^2}),\quad n_f=i, n_i=m+j, \quad i,j\in N^+
  $$

  $R = 1.097 \times 10^7 \,\mathrm{m^{-1}}$

- **玻尔氢原子理论**：
  - 定态、跃迁、角动量量子化 $L = nvr=n\frac{h}{2\pi}$
  - 轨道半径

    $$
    r_n = \frac{\varepsilon_0 h^2}{\pi m e^2} \cdot n^2 = r_1 n^2
    $$

    $r_1 = 5.29 \times 10^{-11}\,\mathrm{m}$

  - 能级

    $$
    E_n = -\frac{me^4}{8\varepsilon_0^2h^2}\cdot \frac{1}{n^2} =\frac{E_1}{n^2}
    $$

    $E_1 = -13.6 \text{ eV}$

### 典型例题

> [!QUESTION] 例1
> 计算氢原子光谱中莱曼系的最短和最长的波长，并指出是否为可见光，能使处于基态的氢原子电离的最大波长是多少？

**解**：莱曼系是电子从 $n \ge 2$ 跃迁到 $n = 1$ 时发出的光谱线。

- 最长波长：$n = 2 \to n = 1$，$\lambda_{\max} = -\frac{4hc}{3E_1}=121.9 \text{ nm}$
- 最短波长：$n = \infty \to n = 1$，$\lambda_{\min} = -\frac{hc}{E_1}=91.4 \text{ nm}$

两者都在紫外光范围内，不是可见光。

能使处于基态的氢原子电离的最大波长是 $91.4 \text{nm}$．

## 14.5 德布罗意假设和电子衍射实验

- **德布罗意假设**：实物粒子具有波粒二象性
  $$
  \begin{cases}
    E = mc^2 = h\nu \\
    p = mv = \frac{h}{\lambda}
  \end{cases}
  $$

### 典型例题

> [!QUESTION] 例1
> 求动能 13.6 eV 的电子的德布罗意波长．

解：$\lambda = h/\sqrt{2m_0E_k} = 3.32 \times 10^{-10} \text{m}$．恰为第一玻尔轨道周长．

## 14.6 波函数的统计诠释

- 波函数 $\Psi(\bm{x}, t)$ 的平方 $|\Psi|^2 = \Psi\overline{\Psi}$ 为粒子在空间 $\bm{x}$ 处出现的概率密度，单值、连续、有限．

## 14.7 不确定性原理

- **不确定关系**：$\hbar = h/(2\pi)$
  - **位置和动量**：

    $$
    \Delta \bm{x} \cdot \Delta \bm{p} \ge \hbar/2
    $$

    $\Delta \bm{x}$ 为位置不确定量，$\Delta \bm{p}$ 为动量不确定量．

  - 能量和时间：
    $$
    \Delta E \cdot \Delta t \ge \hbar/2
    $$

### 典型例题

> [!QUESTION] 例1
> 已知光子的波长 $\lambda = 300\text{ nm}$，如果确定此波长的精确度 $\dfrac{\Delta \lambda}{\lambda} = 10^{-6}$，求光子位置的不确定量

**解**：由德布罗意关系 $p = h/\lambda$，得动量不确定量 $\Delta p = \dfrac{h}{\lambda^2}\Delta\lambda$．

则位置不确定量 $\Delta x \ge \dfrac{\hbar}{2\Delta p} = 0.048\text{ m}$．

## 14.8 薛定谔方程

- **定态薛定谔方程**：

  $$
  \nabla^2\Psi + \frac{2m}{\hbar^2}(E - E_p)\Psi = 0
  $$

### 典型例题

> [!QUESTION] 例1
> 设一粒子沿 $x$ 方向运动，波函数为 $\psi(x) = \dfrac{C}{1+ix}$，求
>
> （1）归一化常数 $C$；（2）概率密度 $w(x)$；（3）概率最大处 $x$．

**解**：（1）归一化 $1 = \displaystyle\int_0^\infty \Psi^*\Psi \mathrm{d}x$

而 $\Psi = C\dfrac{1-ix}{1+x^2} \implies \Psi^* = C\dfrac{1+ix}{1+x^2}$，则

$$
1 = \int_0^\infty \Psi^*\Psi \mathrm{d}x = C^2\int_0^\infty \frac{1}{1+x^2}\mathrm{d}x = C^2\left[\arctan x\right]_0^\infty = C^2\frac{\pi}{2} \implies C = \frac{1}{\sqrt\pi}
$$

（2）$w(x) = \Psi^*\Psi = \frac{1}{\pi(1+x^2)}$．

（3）由 $dw/dx = 0$，得 $x = 0$ 处概率最大．

## 14.9 一维定态

- 势井：粒子势能 $E_p = \begin{cases}0 & \text{if } 0<x<a \\\infty & \text{if } x \le 0 \text{ or } x \ge a\end{cases}$
  - 势井内波函数

    $$
    \frac{{\rm d}^2\Psi}{{\rm d}x^2} + k^2\Psi = 0
    $$

    $k^2 = 2mE/\hbar^2$，解得

    $$
    \Psi_n(x) = \sqrt{\frac{2}{a}}\sin\frac{n\pi x}{a},\quad n=1,2,3,\dots
    $$
    - 能量量子化：$E_n = \dfrac{n^2\pi^2\hbar^2}{2ma^2}$，$n=1,2,3,\dots$．
    - 概率密度：$|\Psi_n|^2 = \dfrac{2}{a}\sin^2\dfrac{n\pi x}{a}$，$n=1,2,3,\dots$．

- **一维方势垒**
  $$
  E_p = \begin{cases}0 & \text{if } x<0 \text{ or } x>a \\ E_{p0} & \text{if } 0<x<a\end{cases}
  $$
  - 隧穿效应：当粒子能量 $E < E_{p0}$ 时，经典物理认为粒子无法穿过势垒，但量子力学允许粒子以一定概率穿过势垒．
- **一维线性谐振子**：

  $$
  E_p = \frac12 kx^2 = \frac12 m\omega^2 x^2
  $$

  $m$ 为振子质量，$\omega = \sqrt{k/m}$ 为固有频率
  - 能量量子化：
    $$
    E_n = \left(n+\frac12\right)\hbar\omega = \left(n+\frac12\right)h\nu,\quad n=0,1,2,\dots
    $$

### 典型例题

> [!QUESTION] 例1
> 设有一个电子在宽为 $a=0.2\text{ nm}$ 的一维无限深方势阱中，（1）计算电子在最低能级时的能量；（2）当电子处于第一激发态时，在势井何处出现概率最小，并求该处的概率密度。

**解**：（1）最低能级为 $n=1$，则 $E_1 = \dfrac{\pi^2\hbar^2}{2ma^2} = 9.43 \text{ eV}$．

（2）第一激发态为 $n=2$，概率密度为

$$
|\Psi_2|^2 = \dfrac{2}{a}\sin^2\dfrac{2\pi x}{a}
$$

分别考察驻点 $x = \frac{a}{4}, \frac{a}{2}, \frac{3a}{4}$ 与边界 $x=0, a$，得概率最小处为 $x = 0,\,\frac{a}{2},\,a$，其概率密度为 $|\Psi_2|^2 = 0$．

> [!QUESTION] 例2
> $H_2$ 分子中原子的振动相当于一维谐振子，劲度系数 $k = 1.13\times 10^3\text{ N/m}$，质量是 $m = 1.67\times 10^{-27}\text{ kg}$，求：
>
> （1）能量本征值；（2）从一激发态跃迁到相邻下一激发态时，辐射光的能量和波长．

**解**：（1）$\omega = \sqrt{k/m} = 8.22\times 10^{14}\text{ rad/s}$，则能量本征值为

$$
E_n = \left(n+\frac12\right)\hbar\omega = \left(n+\frac12\right)\times 0.54\text{ eV},\quad n=0,1,2,\dots
$$

（2）放出的光子能量为 $\Delta E = E_{n+1} - E_n = \hbar\omega = 0.54\text{ eV}$，波长为 $\lambda = hc/\Delta E = 2.3\times 10^{-6}\text{ m}$．

## 14.10 原子的电子壳层结构与排布

- **氢原子量子力学理论**：
  - 电子状态由 $(n, l, m_l, m_s)$ 四个量子数决定．
  - $n$ (主量子数) 决定能量
    $$
    E_n = \frac{1}{n^2}E_1,\quad n=1,2,3,\dots,\quad E_1 = -\frac{me^4}{8\varepsilon_0^2h^2} = -13.6\text{ eV}
    $$
  - $l$ (角量子数) 决定角动量
    $$
    L = \sqrt{l(l+1)}\hbar,\quad l=0,1,2,\dots,n-1
    $$
  - $m_l$ (磁量子数) 决定空间取向。角动量在外磁场方向的分量为
    $$
    L_z = m_l\hbar,\quad m_l=0,\pm1,\pm2,\dots,\pm l
    $$
  - $m_s$ (自旋磁量子数) 决定自旋方向。自旋角动量在外磁场方向的分量为
    $$
    S_z = m_s\hbar,\quad m_s = \pm\frac12
    $$
- **泡利不相容原理**：一个原子内不可能有两个电子具有完全相同的四个量子数．壳层最大电子数 $Z_n = 2n^2$．

### 典型例题

> [!QUESTION] 例1
> 假设氢原子处于 $n=3,l=1$ 的激发态，计算原子的轨道角动量与 $z$ 轴之间的夹角。

**解**：$L_z = m_l\hbar = \hbar,0,-\hbar,\;L=\sqrt{l(l+1)}\hbar = \sqrt{2}\hbar$，则夹角 $\theta$ 满足 $\cos\theta = L_z/L$，得 $\theta = 45^\circ, 90^\circ, 135^\circ$．

---

# 第15章 固体物理与原子核基础

## 15.1 固体的能带理论

- **形成原因**：原子靠近时，由于受相邻原子的相互作用，各原子的电子能级分裂成许多密集的能级形成能带．
- **分类**：
  - **满带** (价带)：被电子填满的带．
  - **导带**：未填满或部分填满的带（电子可自由移动）．
  - **禁带** (能隙 $E_g$)：价带与导带之间的间隙．
- **导电性解释**：
  - **导体**：导带部分填充，或者价带与导带重叠．
  - **半导体**：能隙较窄 ($E_g < 3\text{eV}$)，热激励可使部分电子跃迁至导带．
  - **绝缘体**：满带与空带间隙很大 ($E_g > 3\text{eV}$)．

## 15.2 半导体基础

- **本征半导体**：纯净半导体，载流子为电子和空穴．
- **杂质半导体**：
  - **N型**：掺入五价元素（如磷），施主能级靠近导带，载流子以电子为主．
  - **P型**：掺入三价元素（如硼），受主能级靠近满带，载流子以空穴为主．
- **PN结**：具有单向导电性，是二极管、三极管的基础．

## 15.3 原子核物理

- **核结构**：由质子 ($Z$个) 和中子 ($N$个) 组成．质子数 $Z$ 即原子序数，质量数 $A = Z+N$．
- **核力**：短程强相互作用，具有饱和性和电荷无关性．
- **质量亏损与结合能**：
  - $\Delta m = [Z m_p + (A-Z) m_n] - M$．
  - 结合能 $B = \Delta m c^2$．平均结合能 $B/A$ 越大，核越稳定．
- **衰变定律**：$N(t) = N_0 e^{-\lambda t}$．半衰期 $T_{1/2} = \ln2 / \lambda$．
