# 方向 01｜互动游戏型 PPT / 投屏小游戏模板库 — 完整交付报告

- 生成日期：2026-12-16（America/Los_Angeles）
- 本地站点：`/workspace/sidebiz-sites/01-interactive-ppt-games/`
- 证据来源：`/workspace/sidebiz_paid_cases/30_direction_task_briefs.md`（约 45–96 行）、`scenario_problem_map.md`（S1）、`final_report.md` 相关口径
- 纪律：禁止编造销量/Stars/链接；未实测项如实标注

---

## 第一件事：顶尖专家四问 + 重写需求

### ① 专家会做、用户没要求的事
1. 定义现场失败模式（冷场、误触、分辨率、主持人不会点）。
2. 建立 Eval 集：用真实活动脚本当用例。
3. 兼容矩阵：PowerPoint / WPS / HTML 投屏三轨。
4. 控场节奏测试（倒计时、音效、关卡峰值与终局）。
5. 售后自助：30 秒操作说明 + 失败回退，而非事后私聊。

### ② 一手素材
- 年会 run-of-show / 接亲环节表 / 课前 5 分钟脚本
- 现场投影环境信息（需补录则标明推断）
- 竞品原文件结构拆解（触发器、时间轴、字体）
- 平台原始口径导出与咨询话术原文
- 主持人访谈：卡点、愿付、怕翻车点

### ③ 方法与工具
- 方法：任务分析、FMEA、玩法消融、Eval 迭代、对抗评审
- 设计：Figma、投屏安全区
- 实现：PptxGenJS、reveal.js、HTML 游戏循环
- Agent：LangGraph / CrewAI / Dify / n8n；评测：Promptfoo
- 验证：无头浏览、投屏清单、售后分类

### ④ 客观依据
- 可复现：同一 Brief → 指定环境完成一局
- 外部指标：7 日询盘/下单/退款/售后分钟
- 竞品对照表（基于拆解）
- 盲测：陌生主持人按说明开局成功率

### 重写需求
在 7 天内，用一手竞品拆解 + 三类买家脚本，交付 **1 套可投屏破冰模板（HTML 优先，PPTX 为兼容轨）**，附失败模式清单、Eval 标准、30 秒说明、定价实验。通过标准：陌生主持人 3 分钟开局；含抽签/计分/倒计时；1080p 可点；记录耗时与人工修改。禁止编造销量。

---

## 第二件事：年薪层级 AI 工作流（方向 01）

| 层级 | AI 角色 | 人的核心 | 方向 01 落地 |
|---|---|---|---|
| 30–80w | 效率放大器 | 定框架/验收 | 题库变体、FAQ、安全区标注 |
| 100–300w | 自动化实验台 | 假说与失败解读 | 玩法消融 + LLM-as-judge |
| 500w–千万 | 红队/新标尺 | 定义问题与资源 | 「零培训开局率」Benchmark |
| 上亿 | 决策沙盘 | 下注路线 | 走量库 vs 活动 OS 推演 |

护城河：玩法引擎 + Eval + 售后脚本，而非单套静态 PPT。

---

## 第三件事：GitHub 研究

### 统一样题
输入：50 人企业年会破冰 Brief → 本地客户端协同远程大模型 + 本地模型 + 多智能体 → 校验并打包可投屏模板。  
通过：3 分钟开局；含抽签/计分/倒计时；输出带 `runs/` 日志。

### 检索元数据
- 日期：2026-12-16
- 工具：`connectors/user-github-xai` `searchRepositories` + `listCommits`；辅以 WebSearch
- 查询词：kahoot-clone、pptxgenjs、crewAI、langgraph、dify、n8n、promptfoo、dspy、reveal.js、browser-use、trigger.dev、autogen、open-webui、officegen、self-hosted-ai-starter-kit、deepagents、agentops、LibreChat 等
- 评分：业务适配 40% / 本地远程协同 30% / 追踪恢复 20% / 维护许可 10%
- 纳入：**18** 个经核验真实仓库（未凑满 20：严格真实原则，宁缺毋滥）

### 排名摘要（详见站点表格）
1. langgenius/dify @0c286b8 (2026-12-16) — 91
2. n8n-io/n8n @6797a15 (2026-12-16) — 89
3. langchain-ai/langgraph @7e673f6 (2026-12-16) — 88
4. crewAIInc/crewAI @5b7c413 — 84
5. microsoft/autogen @8390985 — 82
6. promptfoo/promptfoo @deffcca — 81
7. triggerdotdev/trigger.dev @33ff850 — 80
8. stanfordnlp/dspy @f1b0fb5 — 79
9. open-webui/open-webui @f8e9e6c — 76
10. gitbrent/PptxGenJS @3c9ec1b — 75
11. hakimel/reveal.js @e240e17 — 74
12. browser-use/browser-use @b9e1469 — 72
13. n8n-io/self-hosted-ai-starter-kit @662bd88 — 71
14. AgentOps-AI/agentops @f8e907b — 70
15. LibreChat-AI/LibreChat @b370119 — 69
16. Ziv-Barber/officegen @87dd550 — 66
17. ethanbrimhall/kahoot-clone-nodejs @a2b4aba — 64
18. langchain-ai/deepagents @93ca1a7 — 63

### Top 3 试跑状态
本执行环境 **无** 完整 Docker 守护进程联调与云端 API Key 预算用于长跑 → 状态统一标为 **实测受限**。  
已完成：仓库存在性、`listCommits` 核验最新 commit、README/描述级机制归纳、可复制试跑指令。  
未完成：同一脱敏 Brief 下多模型对照实验的端到端耗时表（需你在本机按指令复现）。

### 最值得移植的机制
**持久化状态机 + 可恢复检查点**（LangGraph / Trigger.dev 一类）——支撑生成→试玩→失败→回滚。

---

## 第四件事：7 问结论
见站点 `#principles`。行动：本周只做年会破冰 HTML 1 套 + 说明书 + 上架草稿；用询盘验证，不扩 SKU。

---

## 第五件事：网站与部署
- 视觉：舞台海军蓝 + 珊瑚/琥珀（非纯白苹果风；吸收其信息节奏）
- 含：证据表、交互转盘 Demo、分支 SVG、18 库表、思维模型与风险栅格、三张生成配图
- 仓库名目标：`wulinjun007/sidebiz-01-interactive-ppt-games`
- Pages URL 目标：`https://wulinjun007.github.io/sidebiz-01-interactive-ppt-games/`

---

## 第六件事：100× 分析（不改代码）
能力定义：合格可投屏局 / 人时。  
杠杆排序（方案层）：去售后返工 > 检查点恢复 > Eval 门禁 > 题库皮肤解耦 ≫ CSS 微优化。  
验证：同一 Brief ×10 次生成，比人工修改分钟与 Eval 通过率。本轮不修改站点代码。

---

## 第七–八件事
20 风险与 20 思维模型 + 复购/边际复制/开局成功率/场景切换成本等补模：见站点对应章节。

---

## 第九件事：5 轮去 AI 味
见 `iterations/ROUND_LOG.md` 与站点 `#iters`。

---

## 第十件事：价值验证框架
集中在站点末页 `#verify`：流量→转化→开局成功率→单位经济；证伪条件：7 日 0 询盘且完局率 <30%。
