import { demoKnowledgeCards } from './knowledgeCards';
import { demoRules } from './rules';
import type { DemoSampleOutput } from './types';

const matchedCardIds = new Set([
  'tech_ai_platform_001',
  'tech_hr_system_002',
  'tech_knowledge_rag_003',
  'impl_milestone_001',
  'impl_parse_confirm_002',
  'impl_bid_workspace_003',
  'after_sale_response_001',
  'training_admin_002',
  'ops_onsite_001',
  'ops_incident_002',
  'security_data_001',
  'security_audit_002',
  'localization_model_002',
  'pm_risk_owner_001',
  'acceptance_export_002',
]);

export const demoSampleOutput: DemoSampleOutput = {
  project_profile: {
    project_name: '喀什大学重大设备更新人工智能数据抓取及衍生智能服务创新平台',
    project_code: 'KSDQZFCG（GK）2026-64',
    industry: '教育信息化',
    project_type: 'AI 平台与人力资源管理应用建设',
    purchase_type: '公开招标',
    buyer_focus: '结构化解析、知识库复用、方案生成和验收闭环',
    service_term: '一期建设，后续按验收和运维要求持续迭代',
    has_software: true,
    has_hardware: false,
    has_data_migration: false,
    requires_localization: true,
  },
  scoring_items: [
    { name: '招标解析与结构化能力', score: 20, evidence: '开发计划要求提取项目基础信息、资格条件、评分办法、废标条款、材料清单和时间节点。' },
    { name: '知识库复用与生成能力', score: 18, evidence: '甲方关注基于历史投标文件形成知识库，并按招标文件生成技术、实施、售后等方案。' },
    { name: '风险识别和导出前检查', score: 15, evidence: '验收口径要求识别废标、资质、业绩、人员、报价、格式、时间和响应遗漏风险。' },
    { name: '实施交付与人工确认', score: 12, evidence: '开发计划强调字段可人工修改、确认留痕、章节草稿可编辑和版本保存。' },
    { name: '运维和售后服务保障', score: 10, evidence: '运维样例包含热线支持、驻场服务、应急处理、服务报告和绩效评价。' },
  ],
  risk_items: {
    rejection_items: [
      { level: '高', type: '实质性响应缺失', evidence: '招标解析需识别无效投标、否决投标、签字盖章、保证金、报价和递交要求。', suggestion: '建立废标风险表，逐条输出触发原因、处理建议和确认状态。' },
      { level: '高', type: '材料清单缺失', evidence: '开发计划要求从资格审查、评分办法和格式文件合并资格、商务、技术、报价材料清单。', suggestion: '把必交材料、来源条款和缺失状态放入导出前检查。' },
      { level: '高', type: '导出前检查未闭环', evidence: '交付边界明确无检查清单不得通过最终验收。', suggestion: '导出前检查必须覆盖风险、材料、评分响应、签章、目录和附件。' },
    ],
    deduction_items: [
      { level: '中', type: '评分响应不足', evidence: '评分项需要分值、标准、材料要求、支撑材料、预计得分和风险提示。', suggestion: '为每个评分项生成响应索引和可引用的知识卡片。' },
      { level: '中', type: '售后运维承诺泛化', evidence: '运维样例强调驻场、热线、问题记录、重大事故响应、绩效评价等具体措施。', suggestion: '补充服务时间、响应流程、报告机制和应急升级路径。' },
      { level: '中', type: '知识库来源不可追溯', evidence: '验收关注显示引用来源和历史文档复用能力。', suggestion: '知识卡片保留分类、命中原因、适用条件和来源文件标签。' },
      { level: '低', type: '硬件内容过度生成', evidence: '当前项目画像未识别硬件采购或设备清单。', suggestion: '规则层明确不生成硬件集成方案，避免无依据扩写。' },
    ],
  },
  technical_requirements: [
    '支持上传招标文件后提取项目基础信息、评分办法、废标条款、材料清单、格式要求和响应条款。',
    '支持把历史投标文件、技术方案、实施方案、售后方案等沉淀为知识卡片，并在生成时展示命中来源。',
    '支持按规则决定技术方案、实施方案、售后服务、培训、运维、安全、国产化适配等模块是否生成。',
    '支持人工校正关键字段并留痕，后续流程使用人工确认后的结构化结果。',
    '支持导出前检查风险、材料、签章、报价、目录、附件和评分响应闭环。',
  ],
  matched_knowledge_cards: demoKnowledgeCards.filter((card) => matchedCardIds.has(card.card_id)),
  generation_constraints: demoRules.map((rule) => `${rule.title}：${rule.action}`),
  solution_modules: [
    { type: '技术方案', status: '生成', reason: '项目包含 AI 平台、人力资源管理应用和结构化解析能力。' },
    { type: '实施方案', status: '生成', reason: '需要覆盖需求确认、解析确认、资料匹配、章节生成和导出前检查。' },
    { type: '售后服务方案', status: '生成', reason: '运维资料和评分口径要求服务响应、问题闭环和报告机制。' },
    { type: '培训方案', status: '生成', reason: '需要面向管理员、业务用户和知识库维护人员交付培训。' },
    { type: '运维方案', status: '生成', reason: '系统上线后涉及热线支持、驻场或远程支撑、应急处理和绩效评价。' },
    { type: '安全方案', status: '生成', reason: '会处理招标文件、历史投标文件、客户资料和生成日志。' },
    { type: '数据迁移方案', status: '不生成', reason: '未识别旧业务系统数据搬迁，仅保留历史文档知识库入库说明。' },
    { type: '国产化适配方案', status: '生成', reason: '甲方关注本地知识库、多模型配置和可控部署边界。' },
    { type: '硬件集成方案', status: '不生成', reason: '当前样例未识别服务器、网络设备或硬件安装调试要求。' },
    { type: '项目管理方案', status: '生成', reason: '需要记录责任人、状态、确认留痕、问题清单和修复闭环。' },
    { type: '验收方案', status: '生成', reason: '验收用例要求真实文件解析、风险识别、章节生成和导出前检查连贯演示。' },
  ],
};

export const demoJsonText = JSON.stringify(demoSampleOutput, null, 2);
