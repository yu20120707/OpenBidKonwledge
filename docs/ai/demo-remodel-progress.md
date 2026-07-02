# BidKnowledge AI 投标 Demo 改造进度

## 当前阶段

当前处于 Phase 5 第五切片完成后。

已完成：

- Phase 0：只读理解项目结构和二次改造边界。
- Phase 1：Demo 壳改造。
- Phase 2：新增 Demo 页面骨架。
- Phase 3：Demo 数据文件、知识卡片库和规则库沉淀。
- Phase 4：只读接入现有技术方案工作区、知识库索引、方案目录和正文状态，作为 Demo 数据覆盖来源。
- Phase 5：Demo 首页新增招标文件导入入口、导入摘要、下一步引导、手动刷新快照和演示就绪检查；Demo 子页新增数据来源提示，导入后刷新只读快照，不自动启动 AI 任务。

下一步：

- Phase 5 后续切片：可做真实文件选择手工验收或绿色包验证；如要启动真实招标解析任务，需要单独规划任务状态、取消/恢复、错误展示和回退策略。

## Phase 1 完成内容

新增和调整：

- `client/src/config/featureFlags.ts`
  - 增加 `VITE_DEMO_MODE=true` 控制。
  - 增加 Demo 默认入口和 section 可用性判断。
- `client/src/shared/types/navigation.ts`
  - 增加 Demo 相关 `SectionId`。
- `client/src/app/menuConfig.ts`
  - Demo 模式下只输出演示相关菜单。
  - 非 Demo 模式保留原菜单，不删除旧入口。
- `client/src/App.tsx`
  - Demo 模式默认进入 `demo`。
  - 当前 section 被禁用时回退到 Demo 首页。
- `client/src/app/AppRouter.tsx`
  - 接入 Demo 页面占位。
  - 隐藏功能不再渲染旧页面。
- `client/src/components/Sidebar.tsx`
  - 增加 Demo 相关图标映射。
  - Demo 模式下底部入口文案显示为“模型配置”。
- `client/package.json`
  - `productName` 改为 `AI投标智能方案生成Demo`。
  - `artifactName` 改为 `AI投标Demo-${version}-${os}-${arch}.${ext}`。
  - 增加 `dist:green`。
- `analytics/dashboard/public/src/pages/traffic.js`
  - 增加 Demo 页面中文埋点映射。
- `docs/ai/demo-remodel-plan.md`
  - 记录总体阶段规划。

## Phase 1 验证

已执行：

```powershell
cd client
npm ci
npm run build
$env:VITE_DEMO_MODE='true'; npm run build
```

结果：

- 普通构建通过。
- Demo 模式构建通过。
- 仅存在 Vite chunk size warning，不影响构建。
- 未执行 `npm run dist:green`，避免生成 `client/release/` 打包产物。

## 当前约束

- 第一轮只做演示壳和页面骨架，不接入真实 AI/RAG。
- 不删除旧功能源码、IPC、service。
- 不改 Electron Main 业务链路。
- 不写死 API Key。
- 不提交打包产物。

## Phase 2 完成内容

新增页面骨架：

- `client/src/features/demo/pages/DemoHomePage.tsx`
- `client/src/features/tender-analysis/pages/TenderAnalysisPage.tsx`
- `client/src/features/risk-analysis/pages/RiskAnalysisPage.tsx`
- `client/src/features/knowledge-hit/pages/KnowledgeHitPage.tsx`
- `client/src/features/solution-generate/pages/SolutionGeneratePage.tsx`
- `client/src/features/json-preview/pages/JsonPreviewPage.tsx`
- `client/src/demo-data/sampleOutput.ts`

已实现：

- 页面可从 Demo 侧栏进入。
- 页面展示稳定 mock 内容。
- JSON 输出预览支持复制和导出。
- UI 复用现有全局 CSS、面板、按钮和页面滚动约定。

## Phase 2 验证

已执行：

```powershell
cd client
npm run build
$env:VITE_DEMO_MODE='true'; npm run build
```

结果：

- 普通构建通过。
- Demo 模式构建通过。
- 仅存在 Vite chunk size warning，不影响构建。
- 未执行 `npm run dist:green`，避免生成 `client/release/` 打包产物。

## 甲方资料初步判断

已只读查看目录 `C:\Users\26561\Desktop\模型训练资料\甲方提供资料` 顶层文件名；Phase 3 期间对小型 QA 文档、开发计划 Excel 和部分运维投标样例做了有限抽样。

初步最有价值资料：

- 招标文件：适合用于 Phase 3/4 的招标解析 mock、项目画像字段、评分项/废标项样例。
- 已报价投标文件：适合抽取方案模块、历史响应口径、知识卡片样例。
- 宁波运维项目目录和压缩包：适合做知识卡片库，尤其是运维、售后、项目管理、验收类素材。
- 开发计划 Excel：适合对齐产品能力边界、演示流程和交付节奏。
- `detailQA.docx`：适合抽取甲方关注问题，补充 Demo 演示话术和验收问答。

## Phase 3 完成内容

新增和调整：

- `client/src/demo-data/types.ts`
  - 固定 Demo JSON、知识卡片和规则库类型。
  - 方案模块分类保持 11 类：技术、实施、售后、培训、运维、安全、数据迁移、国产化适配、硬件集成、项目管理、验收。
- `client/src/demo-data/knowledgeCards.ts`
  - 新增 26 张样例知识卡片。
  - 素材口径来自甲方资料抽样和 Phase 3 演示目标，覆盖招标解析、知识库、运维、售后、培训、安全、项目管理、验收等模块。
- `client/src/demo-data/rules.ts`
  - 新增 10 条规则。
  - 规则用于说明哪些方案模块生成、哪些模块不生成，以及 JSON 输出的演示验收要求。
- `client/src/demo-data/sampleOutput.ts`
  - 保持 TS 文件，但拆分为组合输出。
  - 项目画像、评分项、废标项、扣分项、技术需求和方案模块已替换为更贴近甲方资料的 Demo mock。
- `client/src/features/tender-analysis/pages/TenderAnalysisPage.tsx`
  - 补充新增项目画像字段的中文标签。

甲方资料抽样说明：

- 已先列目录和文件类型，再做有限抽样。
- 抽样使用了 `detailQA.docx`、开发计划 Excel、宁波运维投标文件样例的少量结构化线索。
- 606KB 招标 `docx` 是 WPS/兼容包结构，未能通过标准 `word/document.xml` 直接抽取正文；旧 `.doc` 可由 Word 打开，但本轮没有为了抽全文继续转换。
- 没有把敏感报价、真实本机路径、API Key 或大段原文写入代码。

## Phase 3 验证

已执行：

```powershell
cd client
npm run build
$env:VITE_DEMO_MODE='true'; npm run build
```

结果：

- 普通构建通过。
- Demo 模式构建通过。
- 仅存在 Vite chunk size warning，不影响构建。
- 已补充手工 dev 验证：`VITE_DEMO_MODE=true npm run dev` 可启动 Vite 和 Electron。
- 内置浏览器打开 `http://127.0.0.1:5173` 后，默认进入“一键演示”，Demo 侧栏入口可见。
- JSON 输出预览页可展示 `project_profile`、`matched_knowledge_cards`、`generation_constraints`、`solution_modules`。
- 知识库命中页可展示 15 张命中卡片，包含卡片 ID、来源标签、适用条件和不适用条件。
- “复制 JSON”按钮已验证可写入剪贴板并显示“JSON 已复制”Toast。

发现并修复：

- `client/src/features/json-preview/pages/JsonPreviewPage.tsx`
  - 复制 JSON 原先只依赖 `navigator.clipboard.writeText()`。
  - 在内置浏览器验证中首次点击没有写入剪贴板，也没有 Toast。
  - 已补充隐藏 textarea + `document.execCommand('copy')` 降级路径，并重新验证通过。

仍不执行：

```powershell
npm run dist:green
```

原因：当前阶段不提交 release 打包产物，避免生成 `client/release/`。

## Phase 4 第一切片完成内容

目标：

- 逐步接入现有能力，但只做只读适配。
- 不新增 IPC。
- 不启动真实 AI/RAG/招标解析任务。
- 不破坏技术方案原流程。

新增和调整：

- `client/src/demo-data/adapters.ts`
  - 新增 `buildDemoOutputFromWorkspace()`。
  - 从现有 `TechnicalPlanState` 的已完成招标解析任务中只读提取项目画像、技术需求、评分项和废标风险。
  - 从现有 `KnowledgeBaseIndex` 的已完成文档中只读生成知识卡片摘要。
  - 无可用工作区数据时回退 Phase 3 mock。
- `client/src/features/demo/hooks/useDemoOutput.ts`
  - 新增 Demo 数据 hook。
  - 通过现有 `window.yibiao.technicalPlan.loadState()` 和 `window.yibiao.knowledgeBase.list()` 读取快照。
  - 浏览器或无 bridge 环境下保持静态 mock。
- Demo 子页面：
  - `TenderAnalysisPage.tsx`
  - `RiskAnalysisPage.tsx`
  - `KnowledgeHitPage.tsx`
  - `SolutionGeneratePage.tsx`
  - `JsonPreviewPage.tsx`
  - 上述页面统一改为使用 `useDemoOutput()`。

Phase 4 第一切片边界：

- 没有修改 Electron Main、preload、IPC、SQLite migration、taskService 或真实 AI 任务。
- 没有读取本地文件。
- 没有把 Demo 页面变成长任务承载页。
- 当前只是“已有工作区结果的只读展示适配”，不是完整 Phase 4 真实链路接入。

## Phase 4 第一切片验证

已执行：

```powershell
cd client
npm run build
$env:VITE_DEMO_MODE='true'; npm run build
```

结果：

- 普通构建通过。
- Demo 模式构建通过。
- 仅存在 Vite chunk size warning，不影响构建。
- 已执行 `VITE_DEMO_MODE=true npm run dev` 冒烟。
- 浏览器无 Electron bridge 环境下可回退 Phase 3 mock，JSON 页面仍包含 `project_profile`、`matched_knowledge_cards`、`solution_modules`。
- “复制 JSON”仍可写入剪贴板并显示“JSON 已复制”Toast。

dev 日志备注：

- Vite 正常监听 `127.0.0.1:5173`。
- Electron 启动日志出现 GPU cache 创建失败和 OpenCode warmup 缺少二进制提示；本轮 Phase 4 没有触碰相关能力，未作为失败处理。

## Phase 4 第二切片完成内容

目标：

- 在 Demo 首页和 JSON 输出页展示数据来源状态。
- 明确当前输出来自 Phase 3 静态 mock，还是来自现有技术方案工作区 / 知识库索引的只读快照。
- 保持无工作区数据时的稳定回退。

边界：

- 不新增 IPC。
- 不启动真实后台任务。
- 不读取本地文件。
- 不修改技术方案、知识库、废标检查等旧流程状态。

计划验证：

```powershell
cd client
npm run build
$env:VITE_DEMO_MODE='true'; npm run build
```

新增和调整：

- `client/src/demo-data/types.ts`
  - 新增 `DemoDataSourceMeta`、`DemoOutputSnapshot`。
- `client/src/demo-data/adapters.ts`
  - 新增数据来源元信息。
  - 输出 `mock`、`workspace`、`mixed` 三类来源状态。
  - 记录技术方案 bridge、知识库 bridge、已完成解析任务数、已完成知识库文档数。
- `client/src/features/demo/hooks/useDemoOutput.ts`
  - 新增 `useDemoOutputSnapshot()`，保留 `useDemoOutput()` 兼容现有页面。
- `client/src/features/demo/pages/DemoHomePage.tsx`
  - 首页展示“数据来源”和“接入状态”。
- `client/src/features/json-preview/pages/JsonPreviewPage.tsx`
  - JSON 输出页展示当前数据来源。

## Phase 4 第二切片验证

已执行：

```powershell
cd client
npm run build
$env:VITE_DEMO_MODE='true'; npm run build
$env:VITE_DEMO_MODE='true'; npm run dev
```

结果：

- 普通构建通过。
- Demo 模式构建通过。
- 仅存在 Vite chunk size warning，不影响构建。
- 内置浏览器打开 `http://127.0.0.1:5173` 后首页可见“数据来源”“接入状态”“技术方案工作区”“知识库索引”“已完成解析任务”“已完成知识文档”。
- JSON 输出页可见“数据来源”，并继续展示 `project_profile`。
- 验证后已停止 dev server，`127.0.0.1:5173` 无监听。

## Phase 4 第三切片完成内容

目标：

- 继续增强只读工作区适配。
- 把现有 `outlineData` / `contentGenerationSections` 中的目录标题、章节标题和正文完成状态映射到 Demo 方案模块。
- 不触发正文生成任务，不新增 IPC，不接真实 AI/RAG。

新增和调整：

- `client/src/demo-data/adapters.ts`
  - 新增方案模块分类识别。
  - 从 `outlineData.outline` 递归读取章节标题、描述和已有正文。
  - 从 `contentGenerationSections` 读取已生成章节标题、状态和正文内容。
  - 将识别到的方案类别回写到 `solution_modules`：标记为“生成”，并在原因中说明来自当前技术方案目录/正文状态。
  - 将“已只读接入当前方案目录/正文状态”写入 `generation_constraints`。
  - 在数据来源 `notes` 中记录是否读取到可映射的方案目录/正文。

边界：

- 没有修改 Electron Main、preload、IPC、后台任务或技术方案原流程。
- 没有读取本地文件。
- 没有启动目录生成、正文生成或 AI 任务。
- 无目录/正文数据时继续使用 Phase 3/Phase 4 既有回退逻辑。

## Phase 4 第三切片验证

已执行：

```powershell
cd client
npm run build
$env:VITE_DEMO_MODE='true'; npm run build
```

结果：

- 普通构建通过。
- Demo 模式构建通过。
- 仅存在 Vite chunk size warning，不影响构建。
- 本切片未执行 `npm run dist:green`，避免生成 release 产物。

## Phase 5 第一切片完成内容

目标：

- 把 Demo 首页从纯展示看板推进为可操作的演示工作台。
- 复用现有 Main 侧招标文件导入能力。
- 导入后只刷新 Demo 快照，不自动启动 AI 招标解析、废标检查、知识库检索或方案生成任务。

新增和调整：

- `client/src/demo-data/types.ts`
  - `DemoDataSourceMeta` 增加 `tenderFileName`、`tenderParserLabel`。
- `client/src/demo-data/adapters.ts`
  - 数据来源元信息带出当前技术方案工作区中的招标文件名和解析方式。
- `client/src/features/demo/hooks/useDemoOutput.ts`
  - 新增 `useDemoOutputController()`，支持主动刷新 Demo 工作区快照。
  - 保留 `useDemoOutputSnapshot()` 和 `useDemoOutput()` 兼容既有页面。
- `client/src/features/demo/pages/DemoHomePage.tsx`
  - 新增“演示输入”卡片。
  - 通过 `window.yibiao.technicalPlan.importTenderDocument()` 选择/替换招标文件。
  - 成功后刷新 Demo 快照并显示 Toast。
  - LibreOffice / 文档解析依赖提示复用现有 `DocumentParseNoticeProvider`。
- `client/src/styles.css`
  - 补充 Demo 输入卡片样式和窄屏布局。

边界：

- 没有新增 IPC。
- 没有修改 Electron Main、preload 或文件解析 service。
- Renderer 没有直接读取本地文件。
- 没有自动启动真实 AI/RAG/招标解析任务。

## Phase 5 第一切片验证

已执行：

```powershell
cd client
npm run build
$env:VITE_DEMO_MODE='true'; npm run build
$env:VITE_DEMO_MODE='true'; npm run dev
```

结果：

- 普通构建通过。
- Demo 模式构建通过。
- 仅存在 Vite chunk size warning，不影响构建。
- 内置浏览器打开 `http://127.0.0.1:5173` 后，首页可见“演示输入”“选择招标文件”“不自动启动 AI 解析任务”“数据来源”“接入状态”。
- 冒烟验证没有点击“选择招标文件”，避免打开系统文件选择器或改动本机工作区数据。
- 验证后已停止 dev server；`127.0.0.1:5173` 无 Listen 状态。
- 未执行 `npm run dist:green`，避免生成 release 产物。

## Phase 5 第二切片完成内容

目标：

- 在 Phase 5 第一切片的导入入口基础上，补充导入后的摘要展示。
- 让演示人员能从首页明确看到下一步应该查看招标文件解析结果。
- 继续保持不自动启动真实 AI 任务。

新增和调整：

- `client/src/demo-data/types.ts`
  - `DemoDataSourceMeta` 增加 `tenderMarkdownChars`、`tenderImportedAt`。
- `client/src/demo-data/adapters.ts`
  - 从 `TechnicalPlanState.tenderFile` 带出 Markdown 字符数和导入时间。
- `client/src/features/demo/pages/DemoHomePage.tsx`
  - 已导入招标文件时展示解析方式、Markdown 字符数、导入时间。
  - 已导入招标文件时展示“查看解析结果”按钮，引导进入“招标文件解析”页。
  - 未导入时仍展示“选择招标文件”和“不自动启动 AI 解析任务”说明。
- `client/src/styles.css`
  - 补充导入摘要标签和多按钮响应式样式。

边界：

- 没有新增 IPC。
- 没有修改 Electron Main、preload 或文件解析 service。
- 没有点击系统文件选择器。
- 没有启动招标解析、废标检查、知识库检索或方案生成任务。

## Phase 5 第二切片验证

已执行：

```powershell
cd client
npm run build
$env:VITE_DEMO_MODE='true'; npm run build
$env:VITE_DEMO_MODE='true'; npm run dev
```

结果：

- 普通构建通过。
- Demo 模式构建通过。
- 仅存在 Vite chunk size warning，不影响构建。
- 内置浏览器打开 `http://127.0.0.1:5173` 后，首页可见“演示输入”“选择招标文件”“不自动启动 AI 解析任务”“招标文件解析”“数据来源”“接入状态”。
- 本轮未点击“选择招标文件”，避免打开系统文件选择器或改动本机工作区数据。
- 验证后已停止 dev server；`127.0.0.1:5173` 无 Listen 状态。
- 未执行 `npm run dist:green`，避免生成 release 产物。

## Phase 5 第三切片完成内容

目标：

- 支持演示人员在不重启应用的情况下刷新 Demo 工作区快照。
- 辅助后续真实文件选择手工验收。
- 继续保持只读，不自动启动真实 AI 任务。

新增和调整：

- `client/src/features/demo/pages/DemoHomePage.tsx`
  - 接入状态区域新增“快照时间”。
  - 新增“刷新工作区快照”按钮。
  - 点击后复用 `useDemoOutputController().reload()` 重新读取现有技术方案状态和知识库索引。
  - 刷新成功 / 失败走统一 Toast。
- `client/src/styles.css`
  - 新增刷新行布局样式，适配窄屏换行。

边界：

- 没有新增 IPC。
- 没有修改 Electron Main、preload 或文件解析 service。
- 没有打开系统文件选择器。
- 没有启动招标解析、废标检查、知识库检索或方案生成任务。

## Phase 5 第三切片验证

已执行：

```powershell
cd client
npm run build
$env:VITE_DEMO_MODE='true'; npm run build
$env:VITE_DEMO_MODE='true'; npm run dev
```

结果：

- 普通构建通过。
- Demo 模式构建通过。
- 仅存在 Vite chunk size warning，不影响构建。
- 内置浏览器打开 `http://127.0.0.1:5173` 后，首页可见“快照时间”“刷新工作区快照”“演示输入”。
- 已点击“刷新工作区快照”，页面保持正常，浏览器无错误日志。
- Toast 成功文本未在 DOM 文本检查中稳定捕获；本轮以按钮可点击、页面状态正常、无错误日志作为冒烟证据。
- 验证后已停止 dev server；`127.0.0.1:5173` 无 Listen 状态。
- 未执行 `npm run dist:green`，避免生成 release 产物。

## Phase 5 第四切片完成内容

目标：

- 在 Demo 首页展示当前快照的演示就绪程度。
- 让演示人员一眼判断哪些能力来自真实工作区，哪些仍回退静态 Demo 数据。
- 继续保持只读，不自动启动真实 AI 任务。

新增和调整：

- `client/src/features/demo/pages/DemoHomePage.tsx`
  - 新增“演示就绪检查”区域。
  - 从现有 Demo 快照派生 5 项状态：招标文件、招标解析、知识库、方案模块、JSON 输出。
  - 每项展示“就绪”或“待补充”以及对应原因。
- `client/src/styles.css`
  - 新增就绪检查卡片样式。

边界：

- 没有新增 IPC。
- 没有修改 Electron Main、preload 或文件解析 service。
- 没有打开系统文件选择器。
- 没有启动招标解析、废标检查、知识库检索或方案生成任务。

## Phase 5 第四切片验证

已执行：

```powershell
cd client
npm run build
$env:VITE_DEMO_MODE='true'; npm run build
$env:VITE_DEMO_MODE='true'; npm run dev
```

结果：

- 普通构建通过。
- Demo 模式构建通过。
- 仅存在 Vite chunk size warning，不影响构建。
- 内置浏览器打开 `http://127.0.0.1:5173` 后，首页可见“演示就绪检查”“招标文件”“招标解析”“知识库”“方案模块”“JSON 输出”和就绪/待补充状态。
- 浏览器无错误日志。
- 验证后已停止 dev server；`127.0.0.1:5173` 无 Listen 状态。
- 未执行 `npm run dist:green`，避免生成 release 产物。

## Phase 5 第五切片完成内容

目标：

- 让招标解析、风险识别、知识库命中、方案模块生成页面也展示当前数据来源。
- 避免演示时只有首页和 JSON 页能看出当前使用静态 Demo、混合快照还是工作区快照。
- 继续保持只读，不自动启动真实 AI 任务。

新增和调整：

- `client/src/features/demo/components/DemoSourceStrip.tsx`
  - 新增 Demo 子页通用数据来源横条。
  - 展示数据来源标签、说明、快照时间、解析任务数和知识文档数。
- Demo 子页接入来源横条：
  - `client/src/features/tender-analysis/pages/TenderAnalysisPage.tsx`
  - `client/src/features/risk-analysis/pages/RiskAnalysisPage.tsx`
  - `client/src/features/knowledge-hit/pages/KnowledgeHitPage.tsx`
  - `client/src/features/solution-generate/pages/SolutionGeneratePage.tsx`
- `client/src/styles.css`
  - 新增来源横条和窄屏响应式样式。

边界：

- 没有新增 IPC。
- 没有修改 Electron Main、preload 或文件解析 service。
- 没有打开系统文件选择器。
- 没有启动招标解析、废标检查、知识库检索或方案生成任务。

## Phase 5 第五切片验证

已执行：

```powershell
cd client
npm run build
$env:VITE_DEMO_MODE='true'; npm run build
$env:VITE_DEMO_MODE='true'; npm run dev
```

结果：

- 普通构建通过。
- Demo 模式构建通过。
- 仅存在 Vite chunk size warning，不影响构建。
- 内置浏览器打开 `http://127.0.0.1:5173` 后可见 Demo 首页核心内容和来源字段。
- 自动点击子页入口时遇到同名入口选择器不稳定；子页来源横条通过 TypeScript 构建覆盖，后续真实手工验收时需逐页确认。
- 浏览器无错误日志。
- 验证后已停止 dev server；`127.0.0.1:5173` 无 Listen 状态。
- 未执行 `npm run dist:green`，避免生成 release 产物。

## 后续文档要求

后续每个阶段至少维护：

- `docs/ai/demo-remodel-progress.md`：阶段进度、验证、风险。
- `docs/ai/demo-remodel-handoff.md`：给下一轮 Codex 或人工的接手说明。
- `docs/ai/demo-feature-test.md`：功能测试点和手工验收步骤。

## Phase 5 第六切片完成内容

触发原因：

- 真实试用后发现 Demo 模式首屏出现无关的 Agent 服务异常条。
- 招标解析、方案模块生成等页面 hero 标题被裁切，滚动位置异常。
- 一键演示侧面的能力入口看起来像已经运行真实 AI，但当前多数页面仍是只读快照或样例回退。
- 知识库需要支持导入文件并落到现有知识库，而不是只展示静态 mock。

新增和调整：

- `client/src/components/AppShell.tsx`
  - Demo 模式隐藏 `AgentRuntimeStatusBar`，避免缺少 OpenCode runtime 时污染演示首屏。
- `client/src/styles.css`
  - 修正 Demo 首页容器滚动，不再用两行 grid 裁切多 section 页面。
  - 降低二级 Demo hero 标题字号上限，移除负字距，允许长中文标题换行。
  - Demo 子页 grid 改为自适应列，减少无意义嵌套滚动和右侧空列。
- `client/src/features/demo/pages/DemoHomePage.tsx`
  - 新增“知识库资料导入”入口。
  - 复用现有 `window.yibiao.knowledgeBase.uploadDocuments(folderId)`，导入后由 Main 侧知识库链路负责解析、切分、落库和匹配。
  - 订阅知识库事件并刷新 Demo 快照。
- `client/src/features/knowledge-hit/pages/KnowledgeHitPage.tsx`
  - 优先读取成功知识库文档的 `readItems(documentId)` 形成卡片。
  - 无成功文档时回退 Phase 3 样例知识卡片。
- Demo 子页文案：
  - 招标解析、评分/废标识别、方案模块生成页面统一标明“只读快照 / 样例结果 / 不自动启动任务”。
- `client/src/features/json-preview/pages/JsonPreviewPage.tsx`
  - JSON 顶层新增 `_demo_source`，导出文件名区分 mock 与 workspace 快照。

边界：

- 没有新增 IPC。
- 没有修改 Electron Main、preload、知识库 service 或文件解析 service。
- 没有在 Renderer 直接读取本地文件。
- 没有接完整 RAG、向量库或 rerank。
- 没有把 DeepSeek API Key 写入源码或文档。
- 没有执行 `npm run dist:green`。

## Phase 5 第六切片验证

已执行：

```powershell
cd client
npm run build
$env:VITE_DEMO_MODE='true'; npm run build
```

结果：

- 普通构建通过。
- Demo 模式构建通过。
- 仅存在 Vite chunk size warning，不影响构建。
- `VITE_DEMO_MODE=true npm run dev` 已启动，Vite 监听 `http://127.0.0.1:5173`，Electron 同步启动。
- 内置浏览器打开 Demo 首页后，未再出现 Agent 服务异常条。
- 首页可见“知识库资料导入”“导入知识资料”“演示就绪检查”。
- 首页 `developer-secondary-demo-page` 可滚动，hero 标题高度稳定，未发现标题裁切。
- 通过侧边栏逐页打开招标文件解析、评分/废标识别、知识库命中、方案模块生成、JSON 输出预览：
  - 各页面标题正常显示。
  - 四个分析页均可见数据来源横条。
  - 页面文案包含样例/只读/不自动任务提示。
  - 未再出现 Agent 服务异常条。
- 共享 `MarkdownRenderer` 已修复 `key` 被 spread 到 JSX 的 React dev warning；最终刷新后浏览器 error 日志没有新增记录。
- dev server 保持运行，供人工继续测试。

## Phase 5 第七切片真实流程验证

目标：

- 按人工演示路径验证真实配置、真实招标文件导入、真实知识库资料导入和页面读取结果。
- 不再只做静态页面 smoke。

验证动作：

- 检查本机 Electron 用户配置目录中的模型配置。
- 确认文本模型配置为 DeepSeek：
  - provider：`deepseek`
  - base_url：`https://api.deepseek.com`
  - model：`deepseek-v4-flash`
  - API Key 已存在本机配置。
- 使用当前配置调用 DeepSeek `/chat/completions`：
  - HTTP 200。
  - 模型返回中文内容。
  - 未把 API Key 写入仓库或文档。
- 通过同一 Main 侧导入服务验证招标文件：
  - 文件：甲方资料中的喀什大学重大设备更新招标文件。
  - 结果：导入成功。
  - 解析方式：本地解析。
  - Markdown 字符数：81,258。
  - 写入技术方案工作区 `technical-plan/tender.md`。
- 通过同一 Main 侧知识库服务验证知识资料导入：
  - 文件：`detailQA.docx`。
  - 结果：上传任务成功。
  - 处理过程经过复制、解析、AI 首次提取、AI 补充、段落匹配和保存。
  - 最终状态：`success`。
  - 生成知识条目：6 条。
  - 覆盖率：100%。
- 清理一次 harness 失败留下的错误文档，只保留成功导入的 `detailQA.docx`。
- 通过真实 Electron renderer bridge 验证 Demo 页面读取工作区：
  - 首页显示工作区只读快照。
  - 首页显示真实招标文件名、81,258 字符、知识库成功文档 1 个。
  - “查看解析结果”后，招标解析页能显示真实项目名。
  - “查看知识命中”后，知识库命中页能显示 `detailQA.docx` 生成的真实知识条目。
  - JSON 输出页包含 `_demo_source`、workspace 来源和 `matched_knowledge_cards`。
  - 复制 JSON 后，剪贴板内容包含 `_demo_source` 和 `project_profile`。

未完全确认：

- “导出 JSON”按钮已点击并出现成功 Toast，但默认 Downloads 目录未找到落地文件；需要后续在可见 Electron 窗口中确认实际下载保存位置或改为 Main 侧导出。
- 系统原生文件选择框未由自动化工具逐键选择；本轮采用同一 Main 侧 service 并替换 `dialog.showOpenDialog()` 返回真实文件路径，验证的是业务导入链路本身。

## Phase 5 第八切片公开资料导入验证

目标：

- 从公开互联网资料中下载相关招投标/信息化/运维/AI 场景文档，批量导入知识库，验证资料规模扩大后的处理效果。

公开资料来源：

- 国家卫生健康委公开 PDF：人事管理信息系统建设项目竞争性磋商邀请书。
- 清华大学深圳国际研究生院公开 PDF：人力资源系统之基础人事系统项目招标文件信息。
- 司法部公开 PDF：司法部大数据监测分析平台运维服务公开招标文件。
- 深圳市工业和信息化局公开 PDF：“城市+AI”应用场景清单。

本地下载目录：

- `client/.codex-public-docs/`

导入结果：

- 已加入知识库处理任务：4 个文档。
- 全部完成：4 个 `success`。
- 新增知识条目：
  - `public-人事管理信息系统建设项目竞争性磋商.pdf`：41 条。
  - `public-人力资源系统基础人事系统项目招标文件.pdf`：22 条。
  - `public-司法部大数据监测分析平台运维服务.pdf`：41 条。
  - `public-城市AI应用场景清单.pdf`：43 条。
- 合计新增公开资料知识条目：147 条。
- 处理过程覆盖复制、PDF 转 Markdown、AI 首次提取、AI 补充、段落匹配、补漏恢复和保存。

页面验证：

- 真实 Electron renderer bridge 刷新后，首页显示知识库成功文档数为 8 个。
- 知识库命中页显示 32 张命中卡片。
- 命中页可见公开资料生成的条目，例如：
  - `J2EE三层架构技术路线`
  - `技术方案-人力资源系统功能模块`
  - `项目背景理解`
  - `AI+政务办事助手技术方案`
- Demo 模式下未出现 Agent 服务异常条。

注意：

- `client/.codex-public-docs/` 是本轮测试下载目录，不属于产品源码。
- 公开 PDF 导入会产生真实 AI 请求和本机知识库数据；继续扩大资料集前建议先确认成本和数据保留策略。

## Phase 5 第九切片甲方资料支持格式批量入库

目标：

- 验证 `C:\Users\26561\Desktop\模型训练资料\甲方提供资料` 中当前知识库服务可直接处理的资料是否能批量进入知识库。

资料盘点：

- 目录总量：85 个文件，约 651.30 MB。
- 当前知识库上传入口直接支持：`.doc`、`.docx`、`.wps`、`.pdf`、`.md`、`.markdown`。
- 当前目录中直接支持格式：13 个文件，约 246.17 MB。
- 当前目录中暂不直接支持：70 个 PNG、1 个 RAR、1 个 XLSX。

导入策略：

- 复用现有 Main 侧知识库导入链路。
- 已存在且为 `success` 的同名文档跳过，不重复导入。
- 本轮不做 OCR、不解压 RAR、不把 XLSX 临时转换为 Markdown。

结果：

- 13 个支持格式源文件中：
  - 11 个已入库成功。
  - 2 个 PDF 失败，原因均为 `PDF 未检测到可选中文字层`。
- 本轮新增处理 10 个支持格式文档：
  - 8 个 `success`。
  - 2 个 `error`。
- 数据库只读核验：
  - 知识库文档总数：18。
  - 成功文档数：16。
  - 错误文档数：2。
  - 成功知识条目总数：318。
- 甲方目录支持格式中已成功入库的代表性资料包括：
  - 喀什大学重大设备更新招标文件。
  - `202507251108191419招标文件.doc`。
  - 带报价喀什投标文件。
  - 宁波运维项目投标书、资格文件。
  - `detailQA.docx`。

未完成项：

- 两个无文字层 PDF 需要 OCR 后再入库。
- 70 个 PNG 需要 OCR 或整理成 Markdown 后再入库。
- RAR 需要先解压，再按解压后的文件类型处理。
- XLSX 需要转换为 Markdown/CSV 或新增表格解析入口后再入库。
