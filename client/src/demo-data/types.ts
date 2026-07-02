export type DemoKnowledgeCategory =
  | '技术方案'
  | '实施方案'
  | '售后服务方案'
  | '培训方案'
  | '运维方案'
  | '安全方案'
  | '数据迁移方案'
  | '国产化适配方案'
  | '硬件集成方案'
  | '项目管理方案'
  | '验收方案';

export interface DemoKnowledgeCard {
  card_id: string;
  category: DemoKnowledgeCategory;
  title: string;
  hit_reason: string;
  applicable_conditions: string[];
  not_applicable_conditions: string[];
  source_file: string;
}

export interface DemoRule {
  rule_id: string;
  title: string;
  condition: string;
  action: string;
  applies_to: DemoKnowledgeCategory[];
}

export interface DemoSampleOutput {
  project_profile: {
    project_name: string;
    project_code: string;
    industry: string;
    project_type: string;
    purchase_type: string;
    buyer_focus: string;
    service_term: string;
    has_software: boolean;
    has_hardware: boolean;
    has_data_migration: boolean;
    requires_localization: boolean;
  };
  scoring_items: Array<{
    name: string;
    score: number;
    evidence: string;
  }>;
  risk_items: {
    rejection_items: Array<{
      level: string;
      type: string;
      evidence: string;
      suggestion: string;
    }>;
    deduction_items: Array<{
      level: string;
      type: string;
      evidence: string;
      suggestion: string;
    }>;
  };
  technical_requirements: string[];
  matched_knowledge_cards: DemoKnowledgeCard[];
  generation_constraints: string[];
  solution_modules: Array<{
    type: DemoKnowledgeCategory;
    status: '生成' | '不生成';
    reason: string;
  }>;
}

export type DemoDataSourceKind = 'mock' | 'workspace' | 'mixed';

export interface DemoDataSourceMeta {
  kind: DemoDataSourceKind;
  label: string;
  description: string;
  technicalPlanConnected: boolean;
  knowledgeBaseConnected: boolean;
  successfulBidTaskCount: number;
  completedKnowledgeDocumentCount: number;
  tenderFileName?: string;
  tenderMarkdownChars?: number;
  tenderParserLabel?: string | null;
  tenderImportedAt?: string;
  updatedAt: string;
  notes: string[];
}

export interface DemoOutputSnapshot {
  output: DemoSampleOutput;
  source: DemoDataSourceMeta;
}
