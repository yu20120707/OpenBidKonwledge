import type { SectionId } from '../shared/types/navigation';

export const isDemoMode = import.meta.env.VITE_DEMO_MODE === 'true';

export const defaultSection: SectionId = isDemoMode ? 'demo' : 'bid-generation';

export const featureFlags = {
  demo: true,
  tenderAnalysis: true,
  riskAnalysis: true,
  knowledgeHit: true,
  solutionGenerate: true,
  jsonPreview: true,
  modelConfig: true,

  bidOpportunity: !isDemoMode,
  resourceDownload: !isDemoMode,
  businessBid: !isDemoMode,
  imageGeneration: !isDemoMode,
  duplicateCheck: !isDemoMode,
  autoUpdate: !isDemoMode,
  templateSettings: !isDemoMode,
  existingPlanExpansion: !isDemoMode,
  developerTools: !isDemoMode,
};

const demoEnabledSections = new Set<SectionId>([
  'demo',
  'tender-analysis',
  'risk-analysis',
  'knowledge-hit',
  'solution-generate',
  'json-preview',
  'settings',
]);

export function isSectionEnabled(section: SectionId, developerMode = false) {
  if (!isDemoMode) {
    return developerMode || !section.startsWith('developer-');
  }

  return demoEnabledSections.has(section);
}
