# BidKnowledge AI 投标 Demo 二次改造规划

## 目标

把当前 Electron 桌面客户端临时包装成“AI 投标能力 Demo 绿色版”，用于演示 B 团队的 AI / 知识库能力，而不是重构成完整投标平台。

演示主线：

```text
上传招标文件
  -> 招标文件解析
  -> 项目画像识别
  -> 评分项 / 废标项 / 扣分项识别
  -> 知识库命中
  -> 方案模块生成
  -> 结构化 JSON 输出
```

## 改造边界

本轮原则：

- 只隐藏旧入口，不删除旧页面、路由、IPC、service。
- 第一版允许使用 mock 数据，不强行打通完整 RAG 或真实 AI 链路。
- 不改 Electron 主架构，不引入新数据库，不拆后端服务。
- 不做登录、多用户、权限、完整 Word 导出、向量库、rerank。
- 不写死 API Key，不提交 release 打包产物。

## 当前项目落点

客户端当前不是 URL router，而是 `activeSection` 状态驱动的单页切换。

关键文件：

- `client/src/App.tsx`：默认 section、页面访问埋点、禁用 section 回退。
- `client/src/app/AppRouter.tsx`：根据 `SectionId` 渲染页面。
- `client/src/app/menuConfig.ts`：主菜单和二级菜单配置。
- `client/src/shared/types/navigation.ts`：所有菜单 section 类型。
- `client/src/components/Sidebar.tsx`：侧栏图标和菜单展示。
- `analytics/dashboard/public/src/pages/traffic.js`：埋点看板中文页面名映射。
- `client/package.json`：应用名称、构建产物名、绿色包脚本。

## Phase 1：Demo 壳改造

目标：先让客户端进入 Demo 模式时只显示核心入口。

建议修改：

- 新增 `client/src/config/featureFlags.ts`
- 通过 `VITE_DEMO_MODE=true` 控制 Demo 模式
- `menuConfig.ts` 根据 feature flags 输出菜单
- `App.tsx` 默认进入 `demo`
- 当前 section 被禁用时自动回退到 `demo`
- `AppRouter.tsx` 接入 Demo 页面并保护隐藏功能
- `Sidebar.tsx` 补 Demo section 图标
- `package.json`：
  - `productName` 改为 `AI投标智能方案生成Demo`
  - `artifactName` 改为 `AI投标Demo-${version}-${os}-${arch}.${ext}`
  - 新增 `dist:green`

第一版 Demo 侧栏建议：

1. 一键演示
2. 招标文件解析
3. 评分/废标识别
4. 知识库命中
5. 方案模块生成
6. JSON输出预览
7. 模型配置

## Phase 2：Demo 页面骨架

目标：搭出演示路径，不依赖真实任务链路。

建议新增：

- `client/src/features/demo/`
- `client/src/features/tender-analysis/`
- `client/src/features/risk-analysis/`
- `client/src/features/knowledge-hit/`
- `client/src/features/solution-generate/`
- `client/src/features/json-preview/`

页面要求：

- 一键演示页展示上传区、流程进度、最终 JSON 入口。
- 招标文件解析页展示项目画像和需求字段。
- 评分/废标识别页展示评分项、废标项、扣分风险。
- 知识库命中页展示命中卡片、命中原因、适用条件、来源文件。
- 方案模块生成页展示 11 类方案模块和生成约束。
- JSON 输出预览页必须支持展示、复制、导出 JSON。

## Phase 3：Demo 数据

目标：用稳定 mock 数据支撑演示。

建议新增：

- `client/src/demo-data/sampleOutput.json`
- `client/src/demo-data/knowledgeCards.json`
- `client/src/demo-data/rules.json`

标准 JSON 结构先固定为：

```json
{
  "project_profile": {},
  "scoring_items": [],
  "risk_items": {
    "rejection_items": [],
    "deduction_items": []
  },
  "technical_requirements": [],
  "matched_knowledge_cards": [],
  "generation_constraints": [],
  "solution_modules": []
}
```

知识卡片分类固定 11 类：

- 技术方案
- 实施方案
- 售后服务方案
- 培训方案
- 运维方案
- 安全方案
- 数据迁移方案
- 国产化适配方案
- 硬件集成方案
- 项目管理方案
- 验收方案

## Phase 4：逐步接入现有能力

第一版壳完成后，再考虑接入真实能力：

- 文档解析：复用 `fileService.cjs` 和技术方案导入链路。
- 招标解析：复用 `bidAnalysisTask.cjs`。
- 废标识别：复用 `rejectionCheckTask.cjs`。
- 知识库：复用 `knowledgeBaseService.cjs`。
- 方案生成：复用 `contentGenerationTask.cjs` 的生成能力，但需按 Demo JSON 口径加适配层。

接入原则：

- 先做只读适配，不破坏原技术方案流程。
- Demo 页不要直接承载长任务生命周期，长任务仍放 Electron Main。
- Renderer 只负责启动任务、读取状态、展示结果。

## Phase 5：演示工作台入口

在只读适配稳定后，再把 Demo 首页从静态看板推进为可操作的演示工作台。

第一切片目标：

- 复用现有 `technicalPlan.importTenderDocument()`。
- 允许在 Demo 首页选择/替换招标文件。
- 导入后刷新 Demo 只读快照。
- 不自动启动招标解析、废标检查、知识库检索或方案生成 AI 任务。

后续可选切片：

- 展示导入后的文件解析摘要和解析方式。
- 提供“进入招标解析页”的下一步引导。
- 如需启动真实任务，单独定义任务状态、取消/恢复、错误展示和回退策略。

## 验收标准

第一轮验收：

- `cd client; npm run build` 通过。
- Demo 模式下侧栏只显示 Demo 相关入口。
- 旧入口被隐藏，但源码未删除。
- 当前 section 被 feature flag 禁用时会回到 Demo 首页。
- 一键演示页存在。
- JSON 输出预览页存在。
- JSON 可复制、可导出。
- `package.json` 有 `dist:green`。
- 能运行 `npm run dist:green` 生成 zip 绿色包。
- 没有写死 API Key。
- 没有提交 `client/release/` 产物。

## 推荐下一步

下一轮先做 Phase 1 + Phase 2 的静态 Demo 壳。若只改前端与打包配置，预计是 Level 2：涉及多个页面和菜单入口，但不触碰生产数据路径、IPC 业务链路或共享 schema。
