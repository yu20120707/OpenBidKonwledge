import type { KnowledgeBaseIndex } from '../features/knowledge-base/types';
import type { BidAnalysisTaskState, TechnicalPlanState } from '../features/technical-plan/types';
import type { OutlineItem } from '../shared/types/outline';
import { demoKnowledgeCards } from './knowledgeCards';
import { demoSampleOutput } from './sampleOutput';
import type { DemoDataSourceMeta, DemoKnowledgeCard, DemoKnowledgeCategory, DemoOutputSnapshot, DemoSampleOutput } from './types';

export const demoMockSourceMeta: DemoDataSourceMeta = {
  kind: 'mock',
  label: '静态演示数据',
  description: '当前使用 Phase 3 沉淀的稳定 mock，不依赖本地工作区或真实 AI 任务。',
  technicalPlanConnected: false,
  knowledgeBaseConnected: false,
  successfulBidTaskCount: 0,
  completedKnowledgeDocumentCount: 0,
  tenderFileName: undefined,
  tenderMarkdownChars: undefined,
  tenderParserLabel: undefined,
  tenderImportedAt: undefined,
  updatedAt: '',
  notes: ['未读取本地工作区', '未启动真实解析任务', '适合离线演示'],
};

function cloneDemoOutput(): DemoSampleOutput {
  return {
    ...demoSampleOutput,
    project_profile: { ...demoSampleOutput.project_profile },
    scoring_items: demoSampleOutput.scoring_items.map((item) => ({ ...item })),
    risk_items: {
      rejection_items: demoSampleOutput.risk_items.rejection_items.map((item) => ({ ...item })),
      deduction_items: demoSampleOutput.risk_items.deduction_items.map((item) => ({ ...item })),
    },
    technical_requirements: [...demoSampleOutput.technical_requirements],
    matched_knowledge_cards: demoSampleOutput.matched_knowledge_cards.map((card) => ({
      ...card,
      applicable_conditions: [...card.applicable_conditions],
      not_applicable_conditions: [...card.not_applicable_conditions],
    })),
    generation_constraints: [...demoSampleOutput.generation_constraints],
    solution_modules: demoSampleOutput.solution_modules.map((item) => ({ ...item })),
  };
}

function readSuccessfulTask(state: TechnicalPlanState | null | undefined, taskId: string) {
  const task = state?.bidAnalysisTasks?.[taskId];
  return task?.status === 'success' ? task.content.trim() : '';
}

function parseJsonObject(content: string) {
  if (!content) return {};
  const fenced = content.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const raw = (fenced?.[1] || content).trim();
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed as Record<string, unknown> : {};
  } catch {
    return {};
  }
}

function usefulValue(value: unknown) {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed || trimmed === '没有提及' || trimmed === '未提及') return '';
  return trimmed;
}

function stripMarkdownLine(line: string) {
  return line
    .replace(/^#{1,6}\s*/, '')
    .replace(/^[-*+]\s*/, '')
    .replace(/^\d+[.、]\s*/, '')
    .replace(/\*\*/g, '')
    .replace(/\|/g, ' ')
    .trim();
}

function extractRequirementLines(...contents: string[]) {
  return contents
    .flatMap((content) => content.split(/\r?\n/))
    .map(stripMarkdownLine)
    .filter((line) => line.length >= 8 && !/^[:：-]+$/.test(line))
    .filter((line, index, lines) => lines.indexOf(line) === index)
    .slice(0, 6);
}

function parseScore(value: string) {
  const match = value.match(/(\d+(?:\.\d+)?)/);
  return match ? Number(match[1]) : 0;
}

function extractScoringItems(content: string): DemoSampleOutput['scoring_items'] {
  if (!content) return [];
  const blocks = content.split(/(?=【评分项名称】)/).map((block) => block.trim()).filter(Boolean);
  const items = blocks.map((block) => {
    const name = usefulValue(block.match(/【评分项名称】：?([^\n]+)/)?.[1]) || '技术评分项';
    const scoreText = usefulValue(block.match(/【权重\/分值】：?([^\n]+)/)?.[1]);
    const evidence = usefulValue(block.match(/【评分标准】：?([^\n]+)/)?.[1]) || stripMarkdownLine(block.split(/\r?\n/)[0] || '');
    return { name, score: parseScore(scoreText), evidence };
  }).filter((item) => item.name && item.evidence);

  if (items.length) return items.slice(0, 8);

  return extractRequirementLines(content)
    .filter((line) => line.includes('分') || line.includes('评分') || line.includes('技术'))
    .slice(0, 6)
    .map((line) => ({ name: line.slice(0, 28), score: parseScore(line), evidence: line }));
}

function extractRisks(content: string): DemoSampleOutput['risk_items']['rejection_items'] {
  if (!content) return [];
  return extractRequirementLines(content)
    .filter((line) => /无效|废标|否决|不予受理|实质性/.test(line))
    .slice(0, 6)
    .map((line) => ({
      level: '高',
      type: line.includes('废标') ? '废标项' : '无效投标风险',
      evidence: line,
      suggestion: '在导出前检查中逐条确认响应、签章、材料和格式要求。',
    }));
}

function categoryFromDocumentName(fileName: string): DemoKnowledgeCategory {
  if (/售后|服务/.test(fileName)) return '售后服务方案';
  if (/培训/.test(fileName)) return '培训方案';
  if (/运维|维护/.test(fileName)) return '运维方案';
  if (/安全|保密/.test(fileName)) return '安全方案';
  if (/验收|测试/.test(fileName)) return '验收方案';
  if (/实施|项目管理/.test(fileName)) return '实施方案';
  return '技术方案';
}

function categoryFromModuleTitle(title: string): DemoKnowledgeCategory | null {
  if (/数据迁移|数据搬迁|历史数据|数据导入/.test(title)) return '数据迁移方案';
  if (/国产化|信创|适配|麒麟|统信|达梦/.test(title)) return '国产化适配方案';
  if (/硬件|设备|集成|安装调试/.test(title)) return '硬件集成方案';
  if (/售后|质保|服务响应|故障响应/.test(title)) return '售后服务方案';
  if (/培训|交底/.test(title)) return '培训方案';
  if (/运维|维护|巡检|应急/.test(title)) return '运维方案';
  if (/安全|保密|权限|审计/.test(title)) return '安全方案';
  if (/项目管理|组织|质量|进度|风险管理/.test(title)) return '项目管理方案';
  if (/验收|测试|交付/.test(title)) return '验收方案';
  if (/实施|部署|上线|进度计划/.test(title)) return '实施方案';
  if (/技术|架构|系统|平台|功能|接口/.test(title)) return '技术方案';
  return null;
}

function flattenOutlineItems(items: OutlineItem[] = []): OutlineItem[] {
  return items.flatMap((item) => [item, ...flattenOutlineItems(item.children || [])]);
}

function buildModuleEvidence(technicalPlan: TechnicalPlanState | null | undefined) {
  const evidence = new Map<DemoKnowledgeCategory, { titles: string[]; generatedCount: number }>();
  const addEvidence = (category: DemoKnowledgeCategory, title: string, hasGeneratedContent: boolean) => {
    const item = evidence.get(category) || { titles: [], generatedCount: 0 };
    if (title && !item.titles.includes(title)) item.titles.push(title);
    if (hasGeneratedContent) item.generatedCount += 1;
    evidence.set(category, item);
  };

  const outlineItems = flattenOutlineItems(technicalPlan?.outlineData?.outline || []);
  outlineItems.forEach((item) => {
    const category = categoryFromModuleTitle(`${item.title} ${item.description || ''}`);
    if (category) addEvidence(category, item.title, Boolean(item.content?.trim()));
  });

  Object.values(technicalPlan?.contentGenerationSections || {}).forEach((section) => {
    const category = categoryFromModuleTitle(section.title);
    if (category) addEvidence(category, section.title, section.status === 'success' && Boolean(section.content.trim()));
  });

  return evidence;
}

function applyModuleEvidence(output: DemoSampleOutput, evidence: Map<DemoKnowledgeCategory, { titles: string[]; generatedCount: number }>) {
  if (!evidence.size) return false;

  output.solution_modules = output.solution_modules.map((module) => {
    const item = evidence.get(module.type);
    if (!item) return module;

    const firstTitle = item.titles[0] || module.type;
    const generatedText = item.generatedCount > 0 ? `，其中 ${item.generatedCount} 个章节已有正文` : '';
    return {
      ...module,
      status: '生成',
      reason: `当前技术方案目录包含“${firstTitle}”等章节${generatedText}，Demo 方案模块按只读工作区结果标记为生成。`,
    };
  });

  output.generation_constraints = [
    `已只读接入当前方案目录/正文状态：识别到 ${evidence.size} 类方案模块可由现有工作区支撑。`,
    ...output.generation_constraints,
  ];

  return true;
}

function knowledgeCardsFromIndex(index: KnowledgeBaseIndex | null | undefined): DemoKnowledgeCard[] {
  const documents = index?.documents?.filter((document) => document.status === 'success') || [];
  return documents.slice(0, 6).map((document, index) => ({
    card_id: `kb_live_${document.id || index + 1}`,
    category: categoryFromDocumentName(document.file_name),
    title: document.file_name.replace(/\.[^.]+$/, ''),
    hit_reason: `已在当前知识库中完成处理，包含 ${document.item_count || 0} 条知识条目。`,
    applicable_conditions: ['当前知识库已完成文档', '可作为方案生成参考'],
    not_applicable_conditions: ['文档仍在解析或匹配中', '知识条目未确认'],
    source_file: `当前知识库/${document.file_name}`,
  }));
}

function hasAnySuccessfulTask(tasks: Record<string, BidAnalysisTaskState>) {
  return Object.values(tasks).some((task) => task.status === 'success' && task.content.trim());
}

function countSuccessfulTasks(state: TechnicalPlanState | null | undefined) {
  return Object.values(state?.bidAnalysisTasks || {}).filter((task) => task.status === 'success' && task.content.trim()).length;
}

function countCompletedKnowledgeDocuments(index: KnowledgeBaseIndex | null | undefined) {
  return index?.documents?.filter((document) => document.status === 'success').length || 0;
}

export function buildDemoOutputFromWorkspace(
  technicalPlan: TechnicalPlanState | null | undefined,
  knowledgeIndex?: KnowledgeBaseIndex | null,
) {
  return buildDemoSnapshotFromWorkspace(technicalPlan, knowledgeIndex).output;
}

export function buildDemoSnapshotFromWorkspace(
  technicalPlan: TechnicalPlanState | null | undefined,
  knowledgeIndex?: KnowledgeBaseIndex | null,
): DemoOutputSnapshot {
  const output = cloneDemoOutput();
  if (!technicalPlan && !knowledgeIndex) {
    return { output, source: demoMockSourceMeta };
  }

  const successfulBidTaskCount = countSuccessfulTasks(technicalPlan);
  const completedKnowledgeDocumentCount = countCompletedKnowledgeDocuments(knowledgeIndex);
  const technicalPlanConnected = Boolean(technicalPlan);
  const knowledgeBaseConnected = Boolean(knowledgeIndex);
  let usedTechnicalPlan = false;
  let usedKnowledgeBase = false;

  const projectInfo = parseJsonObject(readSuccessfulTask(technicalPlan, 'projectInfo'));
  const delivery = parseJsonObject(readSuccessfulTask(technicalPlan, 'deliveryAndServiceRequirements'));
  const techRequirements = readSuccessfulTask(technicalPlan, 'techRequirements');
  const procurementList = readSuccessfulTask(technicalPlan, 'procurementList');
  const discardedBids = readSuccessfulTask(technicalPlan, 'discardedBids');

  const projectName = usefulValue(projectInfo.project_name) || technicalPlan?.tenderFile?.fileName?.replace(/\.[^.]+$/, '');
  if (projectName) {
    output.project_profile.project_name = projectName;
    usedTechnicalPlan = true;
  }

  const projectCode = usefulValue(projectInfo.project_number);
  if (projectCode) {
    output.project_profile.project_code = projectCode;
    usedTechnicalPlan = true;
  }

  const projectType = usefulValue(projectInfo.project_type);
  if (projectType) {
    output.project_profile.project_type = projectType;
    usedTechnicalPlan = true;
  }

  const serviceTerm = usefulValue(delivery.implementation_period) || usefulValue(delivery.warranty_period);
  if (serviceTerm) {
    output.project_profile.service_term = serviceTerm;
    usedTechnicalPlan = true;
  }

  const requirements = extractRequirementLines(techRequirements, procurementList);
  if (requirements.length) {
    output.technical_requirements = requirements;
    usedTechnicalPlan = true;
  }

  const scoringItems = extractScoringItems(techRequirements);
  if (scoringItems.length) {
    output.scoring_items = scoringItems;
    usedTechnicalPlan = true;
  }

  const rejectionItems = extractRisks(discardedBids);
  if (rejectionItems.length) {
    output.risk_items.rejection_items = rejectionItems;
    usedTechnicalPlan = true;
  }

  const liveKnowledgeCards = knowledgeCardsFromIndex(knowledgeIndex);
  if (liveKnowledgeCards.length) {
    output.matched_knowledge_cards = [
      ...liveKnowledgeCards,
      ...demoKnowledgeCards.filter((card) => card.category === '验收方案' || card.category === '项目管理方案').slice(0, 3),
    ];
    usedKnowledgeBase = true;
  }

  const moduleEvidence = buildModuleEvidence(technicalPlan);
  if (applyModuleEvidence(output, moduleEvidence)) {
    usedTechnicalPlan = true;
  }

  if (technicalPlan?.bidAnalysisTasks && hasAnySuccessfulTask(technicalPlan.bidAnalysisTasks)) {
    output.generation_constraints = [
      '已只读接入当前技术方案工作区：优先使用已完成的招标解析结果覆盖 Demo mock。',
      ...output.generation_constraints,
    ];
  }

  const hasWorkspaceData = usedTechnicalPlan || usedKnowledgeBase;
  const source: DemoDataSourceMeta = {
    kind: hasWorkspaceData ? (usedTechnicalPlan && usedKnowledgeBase ? 'workspace' : 'mixed') : 'mock',
    label: hasWorkspaceData ? '工作区只读快照' : '静态演示数据',
    description: hasWorkspaceData
      ? '当前输出优先使用现有技术方案工作区或知识库索引中的已完成结果，缺失部分继续回退 mock。'
      : '已连接现有 bridge，但没有可用于覆盖 Demo 的已完成工作区结果，继续使用稳定 mock。',
    technicalPlanConnected,
    knowledgeBaseConnected,
    successfulBidTaskCount,
    completedKnowledgeDocumentCount,
    tenderFileName: technicalPlan?.tenderFile?.fileName,
    tenderMarkdownChars: technicalPlan?.tenderFile?.markdownChars,
    tenderParserLabel: technicalPlan?.tenderFile?.parserLabel,
    tenderImportedAt: technicalPlan?.tenderFile?.importedAt,
    updatedAt: new Date().toISOString(),
    notes: [
      technicalPlanConnected ? '已读取技术方案状态' : '未连接技术方案状态',
      knowledgeBaseConnected ? '已读取知识库索引' : '未连接知识库索引',
      moduleEvidence.size ? '已读取方案目录/正文状态' : '未发现可映射的方案目录/正文',
      hasWorkspaceData ? '未启动新的后台任务' : '未发现已完成结果',
    ],
  };

  return { output, source };
}
