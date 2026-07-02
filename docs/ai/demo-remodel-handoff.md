# AI 投标 Demo 改造 Handoff

## 当前状态

已完成 Phase 1、Phase 2、Phase 3、Phase 4 第一切片、Phase 4 第二切片、Phase 4 第三切片、Phase 5 第一切片、Phase 5 第二切片、Phase 5 第三切片、Phase 5 第四切片和 Phase 5 第五切片。

当前 Demo 模式通过 `VITE_DEMO_MODE=true` 启用：

- Demo 模式默认进入 `demo`。
- 侧栏只显示 Demo 相关入口和底部模型配置。
- 隐藏旧功能入口，不删除旧源码、IPC、service。
- Demo 页面使用前端 mock 数据，不接真实 AI/RAG。
- Phase 3 已把 mock 数据拆分为类型、知识卡片库、规则库和组合输出。
- Phase 4 第一切片已只读接入现有技术方案工作区和知识库索引；无数据时回退 mock。
- Phase 4 第二切片已展示数据来源和接入状态，演示时可区分静态 mock 与工作区只读快照。
- Phase 4 第三切片已只读映射方案目录和正文状态到 11 类方案模块摘要。
- Phase 5 第一切片已在 Demo 首页新增招标文件导入入口，导入后刷新 Demo 快照，但不自动启动真实 AI 任务。
- Phase 5 第二切片已补充导入后的解析摘要和“查看解析结果”下一步引导。
- Phase 5 第三切片已补充“刷新工作区快照”和快照时间，方便真实导入后的手工验收。
- Phase 5 第四切片已补充“演示就绪检查”，区分真实工作区数据和静态 Demo 回退。
- Phase 5 第五切片已在四个 Demo 子页补充数据来源横条。

## 关键文件

- `client/src/config/featureFlags.ts`
- `client/src/app/menuConfig.ts`
- `client/src/app/AppRouter.tsx`
- `client/src/App.tsx`
- `client/src/components/Sidebar.tsx`
- `client/src/shared/types/navigation.ts`
- `client/src/demo-data/sampleOutput.ts`
- `client/src/demo-data/types.ts`
- `client/src/demo-data/knowledgeCards.ts`
- `client/src/demo-data/rules.ts`
- `client/src/demo-data/adapters.ts`
- `client/src/features/demo/hooks/useDemoOutput.ts`
- `client/src/features/demo/pages/DemoHomePage.tsx`
- `client/src/features/tender-analysis/pages/TenderAnalysisPage.tsx`
- `client/src/features/risk-analysis/pages/RiskAnalysisPage.tsx`
- `client/src/features/knowledge-hit/pages/KnowledgeHitPage.tsx`
- `client/src/features/solution-generate/pages/SolutionGeneratePage.tsx`
- `client/src/features/json-preview/pages/JsonPreviewPage.tsx`
- `client/src/styles.css`
- `analytics/dashboard/public/src/pages/traffic.js`
- `client/package.json`

## 当前验证

Phase 1 / Phase 2 已通过：

```powershell
cd client
npm run build
$env:VITE_DEMO_MODE='true'; npm run build
```

Phase 3 完成后已重新执行同样两条构建命令，均通过；仅存在既有 Vite chunk size warning。

补充 dev 验证：

- `VITE_DEMO_MODE=true npm run dev` 可启动。
- 内置浏览器打开 `http://127.0.0.1:5173` 后默认进入“一键演示”。
- JSON 输出预览、知识库命中页、复制 JSON Toast 已验证。
- “导出 JSON”只验证按钮存在，未实际下载文件。

Phase 4 第一切片已通过：

```powershell
cd client
npm run build
$env:VITE_DEMO_MODE='true'; npm run build
```

结果：两条均通过，仅存在既有 Vite chunk size warning。

补充冒烟：

- `VITE_DEMO_MODE=true npm run dev` 可启动。
- 浏览器访问 `http://127.0.0.1:5173` 时，无 Electron bridge 也能回退 mock。
- JSON 输出页字段和复制按钮验证通过。
- Electron 日志出现 GPU cache / OpenCode warmup 提示，和本轮 Demo 只读适配无关。

Phase 4 第二切片已通过：

```powershell
cd client
npm run build
$env:VITE_DEMO_MODE='true'; npm run build
$env:VITE_DEMO_MODE='true'; npm run dev
```

结果：

- 两条构建均通过，仅存在既有 Vite chunk size warning。
- 首页可见数据来源和接入状态。
- JSON 输出页可见数据来源并继续展示结构化字段。
- dev 验证后已停止 `127.0.0.1:5173`。

Phase 4 第三切片已通过：

```powershell
cd client
npm run build
$env:VITE_DEMO_MODE='true'; npm run build
```

结果：

- 两条构建均通过，仅存在既有 Vite chunk size warning。
- 已验证 TypeScript 能通过只读 `outlineData` / `contentGenerationSections` 映射。
- 本切片未启动 dev 页面复测真实工作区数据；无真实目录/正文时仍走既有 mock 回退。

Phase 5 第一切片已通过：

```powershell
cd client
npm run build
$env:VITE_DEMO_MODE='true'; npm run build
$env:VITE_DEMO_MODE='true'; npm run dev
```

结果：

- 两条构建均通过，仅存在既有 Vite chunk size warning。
- 首页可见“演示输入”“选择招标文件”“不自动启动 AI 解析任务”“数据来源”“接入状态”。
- 冒烟验证没有点击“选择招标文件”，避免打开系统文件选择器或改动本机工作区数据。
- dev 验证后已停止 `127.0.0.1:5173` Listen 状态。

Phase 5 第二切片已通过：

```powershell
cd client
npm run build
$env:VITE_DEMO_MODE='true'; npm run build
$env:VITE_DEMO_MODE='true'; npm run dev
```

结果：

- 两条构建均通过，仅存在既有 Vite chunk size warning。
- 首页可见“演示输入”“选择招标文件”“不自动启动 AI 解析任务”“招标文件解析”“数据来源”“接入状态”。
- 已导入招标文件时，首页会展示解析方式、Markdown 字符数、导入时间和“查看解析结果”按钮。
- 本轮未点击“选择招标文件”，避免打开系统文件选择器或改动本机工作区数据。

Phase 5 第三切片已通过：

```powershell
cd client
npm run build
$env:VITE_DEMO_MODE='true'; npm run build
$env:VITE_DEMO_MODE='true'; npm run dev
```

结果：

- 两条构建均通过，仅存在既有 Vite chunk size warning。
- 首页可见“快照时间”“刷新工作区快照”“演示输入”。
- 已点击“刷新工作区快照”，页面保持正常，浏览器无错误日志。
- Toast 成功文本未在 DOM 文本检查中稳定捕获；本轮以按钮可点击、页面状态正常、无错误日志作为冒烟证据。

Phase 5 第四切片已通过：

```powershell
cd client
npm run build
$env:VITE_DEMO_MODE='true'; npm run build
$env:VITE_DEMO_MODE='true'; npm run dev
```

结果：

- 两条构建均通过，仅存在既有 Vite chunk size warning。
- 首页可见“演示就绪检查”“招标文件”“招标解析”“知识库”“方案模块”“JSON 输出”和就绪/待补充状态。
- 浏览器无错误日志。

Phase 5 第五切片已通过：

```powershell
cd client
npm run build
$env:VITE_DEMO_MODE='true'; npm run build
$env:VITE_DEMO_MODE='true'; npm run dev
```

结果：

- 两条构建均通过，仅存在既有 Vite chunk size warning。
- 子页来源横条通过 TypeScript 构建覆盖。
- dev 冒烟可打开 Demo 首页，浏览器无错误日志。
- 自动点击子页入口时遇到同名入口选择器不稳定；后续真实手工验收时需要逐页确认来源横条。

未执行：

```powershell
npm run dist:green
```

原因：当前阶段不提交 release 打包产物，避免污染 `client/release/`。

## Phase 3 数据现状

已完成：

1. `sampleOutput.ts` 保持 TS 文件，但改为从知识卡片库和规则库组合输出。
2. `knowledgeCards.ts` 新增 26 张样例知识卡片。
3. `rules.ts` 新增 10 条规则。
4. 项目画像、评分项、废标项、扣分项、技术需求和方案模块已替换为更贴近甲方资料的 mock。
5. 新增数据没有接真实 AI/RAG，没有读取本地文件，也没有引入新的 IPC。

资料使用说明：

- 已先列目录和文件类型。
- 已有限抽样 `detailQA.docx`、开发计划 Excel、宁波运维投标文件样例。
- 招标文件正文抽取不完整，当前主要使用文件名、现有项目名和开发计划中的招标解析字段口径组织 Demo 数据。
- 未写入敏感报价、真实本机路径、API Key 或大段原文。

## 下一步建议：Phase 4

Phase 4 如要逐步接入现有能力，建议先做只读适配评估，不要直接改原业务链路：

1. 文档解析：评估复用 `fileService.cjs` 的只读入口。
2. 招标解析：评估 `bidAnalysisTask.cjs` 输出如何映射到 Demo JSON。
3. 废标识别：评估 `rejectionCheckTask.cjs` 风险项如何复用。
4. 知识库：评估 `knowledgeBaseService.cjs` 条目如何映射到知识卡片。
5. 方案生成：评估现有正文生成结果如何转换为 11 类方案模块。

当前 Phase 4 第一切片已完成第一个安全落点：

- Demo 页面调用已有 `technicalPlan.loadState()` 读取技术方案快照。
- Demo 页面调用已有 `knowledgeBase.list()` 读取知识库索引。
- 只读映射到 Demo JSON，不启动真实任务。

当前 Phase 4 第二切片已完成：

- `useDemoOutputSnapshot()` 输出数据和来源元信息。
- 一键演示页展示技术方案工作区、知识库索引、已完成解析任务、已完成知识文档。
- JSON 输出页展示当前数据来源说明。

当前 Phase 4 第三切片已完成：

- `adapters.ts` 递归读取 `outlineData.outline` 的标题、描述和已有正文。
- `adapters.ts` 读取 `contentGenerationSections` 的标题、状态和正文。
- 识别到方案模块类别后，会把对应 `solution_modules` 标记为“生成”，并写入来自工作区目录/正文的原因。
- 数据来源 notes 会展示是否读取到可映射的方案目录/正文。

当前 Phase 5 第一切片已完成：

- Demo 首页新增“演示输入”卡片。
- 复用 `window.yibiao.technicalPlan.importTenderDocument()`，Renderer 不直接读本地文件。
- 导入成功后通过 `useDemoOutputController().reload()` 刷新 Demo 快照。
- 数据来源元信息展示 `tenderFileName` 和 `tenderParserLabel`。
- 当前入口只负责导入/刷新，不自动启动招标解析、废标检查、知识库检索或方案生成任务。

当前 Phase 5 第二切片已完成：

- 数据来源元信息继续展示 `tenderMarkdownChars` 和 `tenderImportedAt`。
- Demo 首页已导入状态会展示解析方式、Markdown 字符数和导入时间。
- Demo 首页已导入状态会出现“查看解析结果”按钮，跳转到 `tender-analysis`。
- 仍然不自动启动真实 AI 任务。

当前 Phase 5 第三切片已完成：

- Demo 首页接入状态区域展示快照时间。
- Demo 首页新增“刷新工作区快照”按钮。
- 刷新复用 `useDemoOutputController().reload()`，只读读取现有技术方案状态和知识库索引。
- 刷新动作不打开文件选择器，不启动真实 AI 任务。

当前 Phase 5 第四切片已完成：

- Demo 首页新增“演示就绪检查”区域。
- 就绪状态从现有 `snapshot.output` 和 `snapshot.source` 派生。
- 检查项包括招标文件、招标解析、知识库、方案模块、JSON 输出。
- 该区域只展示状态，不启动任务、不修改工作区。

当前 Phase 5 第五切片已完成：

- 新增 `DemoSourceStrip` 通用组件。
- 招标解析、风险识别、知识库命中、方案模块生成页面均接入数据来源横条。
- 横条展示数据来源、快照时间、解析任务数和知识文档数。
- 该横条只读取现有 Demo snapshot，不启动任务、不修改工作区。

当前 Phase 5 第六切片已完成：

- Demo 模式下隐藏无关的 Agent runtime 状态条，避免 OpenCode binary 缺失时影响演示。
- 修复 Demo 页面主要 UI 位置问题：
  - 首页恢复外层滚动。
  - 二级 hero 标题移除负字距并降低字号上限。
  - 子页内容 grid 改为自适应，减少局部滚动和右侧空白。
- Demo 首页新增“知识库资料导入”入口，复用现有 `knowledgeBase.uploadDocuments(folderId)`。
- 知识库命中页优先读取成功知识库文档的 `readItems(documentId)`，无成功文档时回退样例卡片。
- 招标解析、风险识别、方案模块生成页面文案已降级为“只读快照/样例结果”，避免误以为已经启动真实 AI。
- JSON 输出顶层包含 `_demo_source`，导出文件名区分 mock/workspace。

验证：

- `cd client; npm run build` 通过。
- `cd client; $env:VITE_DEMO_MODE='true'; npm run build` 通过。
- 仅存在既有 Vite chunk size warning。
- `VITE_DEMO_MODE=true npm run dev` 已启动，当前 Vite 地址为 `http://127.0.0.1:5173`。
- 内置浏览器 smoke 已确认：
  - 首页无 Agent 服务异常条。
  - 首页可见知识库导入入口和就绪检查。
  - 首页可滚动，hero 标题未裁切。
  - 侧边栏可切换招标文件解析、评分/废标识别、知识库命中、方案模块生成、JSON 输出预览。
  - 四个分析页可见数据来源横条。
  - 最终刷新后浏览器 error 日志没有新增记录。

后续如果继续 Phase 5，应单独定义下一切片：

1. 做一次真实文件选择手工验收，确认导入成功后首页摘要、就绪检查、刷新快照、各 Demo 页面数据覆盖和子页来源横条。
2. 点击“导入知识资料”做真实知识库导入手工验收，确认文件选择、处理任务、知识库事件刷新和命中页条目读取；本轮未自动点击该按钮，避免打开系统文件选择器。
3. 如要接入已有招标解析任务启动入口，必须明确任务状态、取消/恢复、错误展示和回退策略。
4. 如要配置 DeepSeek 模型，只能写入本机用户配置，不能写入源码或文档。
5. 如要生成绿色包，再单独运行 `npm run dist:green` 并确认不提交 `client/release/`。

## 最新真实流程验证记录

已完成：

- DeepSeek 文本模型配置已在本机用户配置文件中存在。
- 使用当前配置请求 DeepSeek `/chat/completions` 成功，返回 HTTP 200 和中文内容。
- 真实招标文件已导入技术方案工作区：
  - 文件名：喀什大学重大设备更新项目招标文件。
  - 解析方式：本地解析。
  - Markdown：81,258 字符。
- 真实知识库资料已导入：
  - 文件：`detailQA.docx`。
  - 状态：`success`。
  - 条目数：6。
  - 页面知识命中已能读取真实条目。
- 真实 Electron renderer bridge 验证通过：
  - 首页显示工作区只读快照。
  - 首页显示招标文件和知识库成功文档数。
  - 招标解析页显示真实项目名。
  - 知识库命中页显示真实知识条目。
  - JSON 页包含 `_demo_source`。
  - 复制 JSON 可写入剪贴板。

注意：

- 自动化未逐键操作系统文件选择框；验证方式是用同一 Main 侧 service 替换 `dialog.showOpenDialog()` 返回真实文件路径。
- “导出 JSON”按钮 Toast 成功，但未在默认 Downloads 目录找到文件，建议后续修成 Main 侧确定路径导出或补 Electron 下载路径验证。
- 由于真实知识库导入会触发 AI 请求，继续导入大型历史投标书前应先控制文件数量和批次。

## 最新公开资料导入记录

已从公开互联网资料下载并导入 4 份 PDF：

- 人事管理信息系统建设项目竞争性磋商邀请书。
- 人力资源系统之基础人事系统项目招标文件信息。
- 司法部大数据监测分析平台运维服务公开招标文件。
- “城市+AI”应用场景清单。

结果：

- 4 个文档全部 `success`。
- 合计新增 147 条知识条目。
- 真实 Electron 页面刷新后，知识库成功文档数为 8 个，知识库命中页显示 32 张卡片。
- 可见公开资料条目，包括 J2EE 三层架构、人力资源系统功能模块、大数据平台运维服务、AI+政务办事助手等。

本地下载目录：

- `client/.codex-public-docs/`

注意：

- 该目录是测试下载物，不是产品源码。
- 后续如要提交仓库，建议把该目录加入忽略或删除，避免把公开 PDF 测试物误提交。

## 最新甲方资料批量入库记录

已检查目录：

- `C:\Users\26561\Desktop\模型训练资料\甲方提供资料`

当前结论：

- 不能把目录中的所有原始资料无差别直接加入知识库。
- 现有知识库入口可直接处理 Word/PDF/Markdown 类文本资料。
- PNG、RAR、XLSX 仍需要预处理或新增解析能力。

本轮已完成：

- 目录内 13 个直接支持格式源文件已按去重策略处理。
- 其中 11 个源文件已成功在知识库中形成条目。
- 2 个 PDF 失败，原因是扫描型或图片型 PDF 没有可选中文字层。
- 本机知识库只读查询结果：
  - 文档总数：18。
  - 成功文档数：16。
  - 错误文档数：2。
  - 成功知识条目总数：318。

下一步建议：

1. 对 70 个 PNG 和 2 个无文字层 PDF 增加 OCR 预处理，再写回 Markdown 后入库。
2. 对 RAR 先解压并枚举内部文件，再复用现有知识库导入。
3. 对 XLSX 先做表格转 Markdown/CSV，或新增 Main 侧表格解析服务。
4. 后续展示页应区分“已入库资料”“需 OCR 资料”“需解压/转换资料”，避免用户误以为整目录已全部完成。

## 甲方资料使用优先级

目录：`C:\Users\26561\Desktop\模型训练资料\甲方提供资料`

建议优先级：

1. 招标文件：抽取项目画像、评分项、废标项、扣分项、技术需求。
2. 已报价投标文件：抽取方案模块样例和可复用表达。
3. 宁波运维项目资料：抽取知识卡片，尤其是运维、售后、验收、项目管理。
4. 开发计划 Excel：对齐 Demo 能力边界和后续路线图。
5. `detailQA.docx`：沉淀甲方问题和演示答疑口径。

## 风险与约束

- 不要把甲方原文大段硬编码进组件。
- 不要把真实敏感文件名、路径、报价等低必要信息上报埋点。
- Renderer 不直接读本地文件，Phase 3 仅在开发时人工抽样整理为 demo-data。
- Phase 4 以后如果接真实解析链路，应复用 Electron Main 的 `fileService.cjs` 和后台任务体系。
