import { useEffect, useState } from 'react';
import type { SectionId } from '../shared/types/navigation';
import { getAppMenuItemById } from './menuConfig';
import { defaultSection, isSectionEnabled } from '../config/featureFlags';
import BidOpportunityPage from '../features/bid-opportunity/pages/BidOpportunityPage';
import BusinessBidPage from '../features/business-bid/pages/BusinessBidPage';
import DemoHomePage from '../features/demo/pages/DemoHomePage';
import JsonPreviewPage from '../features/json-preview/pages/JsonPreviewPage';
import KnowledgeHitPage from '../features/knowledge-hit/pages/KnowledgeHitPage';
import RiskAnalysisPage from '../features/risk-analysis/pages/RiskAnalysisPage';
import SolutionGeneratePage from '../features/solution-generate/pages/SolutionGeneratePage';
import TenderAnalysisPage from '../features/tender-analysis/pages/TenderAnalysisPage';
import DeveloperDemoPage, { isDeveloperDemoSection } from '../features/developer/pages/DeveloperDemoPage';
import OpenCodeAgentTestPage from '../features/developer/pages/OpenCodeAgentTestPage';
import DeveloperTestPage from '../features/developer/pages/DeveloperTestPage';
import ExportFormatPage from '../features/export-format/pages/ExportFormatPage';
import MyTemplatesPage from '../features/export-format/pages/MyTemplatesPage';
import DuplicateCheckPage from '../features/duplicate-check/pages/DuplicateCheckPage';
import KnowledgeBasePage from '../features/knowledge-base/pages/KnowledgeBasePage';
import RejectionCheckPage from '../features/rejection-check/pages/RejectionCheckPage';
import ResourcesPage from '../features/resources/pages/ResourcesPage';
import SettingsPage from '../features/settings/pages/SettingsPage';
import TechnicalPlanHome from '../features/technical-plan/pages/TechnicalPlanHome';
import SecondaryMenuPage from '../shared/ui/SecondaryMenuPage';

interface AppRouterProps {
  activeSection: SectionId;
  developerMode: boolean;
  onDeveloperModeChange: (developerMode: boolean) => void;
  onSectionChange: (section: SectionId) => void;
  registerLeaveGuard?: (guard: ((nextSection?: string) => Promise<boolean>) | null) => void;
}

function AppRouter({ activeSection, developerMode, onDeveloperModeChange, onSectionChange, registerLeaveGuard }: AppRouterProps) {
  const visibleSection = isSectionEnabled(activeSection, developerMode) ? activeSection : defaultSection;
  const activeMenuItem = getAppMenuItemById(visibleSection, developerMode);
  const [editingTemplateId, setEditingTemplateId] = useState<string | null>(null);

  useEffect(() => {
    if (visibleSection !== 'my-templates') {
      setEditingTemplateId(null);
    }
  }, [visibleSection]);

  if (activeMenuItem?.children?.length) {
    return <SecondaryMenuPage menuItem={activeMenuItem} onNavigate={onSectionChange} />;
  }

  if (isDeveloperDemoSection(visibleSection)) {
    return <DeveloperDemoPage sectionId={visibleSection} />;
  }

  switch (visibleSection) {
    case 'demo':
      return <DemoHomePage onSectionChange={onSectionChange} />;
    case 'tender-analysis':
      return <TenderAnalysisPage />;
    case 'risk-analysis':
      return <RiskAnalysisPage />;
    case 'knowledge-hit':
      return <KnowledgeHitPage />;
    case 'solution-generate':
      return <SolutionGeneratePage />;
    case 'json-preview':
      return <JsonPreviewPage />;
    case 'technical-plan':
      return <TechnicalPlanHome workflowKind="technical-plan" registerLeaveGuard={registerLeaveGuard} onSectionChange={onSectionChange} />;
    case 'existing-plan-expansion':
      return <TechnicalPlanHome workflowKind="existing-plan-expansion" registerLeaveGuard={registerLeaveGuard} onSectionChange={onSectionChange} />;
    case 'business-bid':
      return <BusinessBidPage />;
    case 'document-knowledge-base':
      return <KnowledgeBasePage />;
    case 'resources':
      return <ResourcesPage />;
    case 'duplicate-check':
      return <DuplicateCheckPage />;
    case 'rejection-check':
      return <RejectionCheckPage />;
    case 'my-templates':
      return editingTemplateId
        ? <ExportFormatPage mode="edit" templateId={editingTemplateId} onBack={() => setEditingTemplateId(null)} />
        : <MyTemplatesPage onCreateTemplate={() => onSectionChange('new-template')} onEditTemplate={setEditingTemplateId} />;
    case 'new-template':
      return <ExportFormatPage mode="create" />;
    case 'export-format':
      return <ExportFormatPage mode="create" />;
    case 'bid-opportunity':
      return <BidOpportunityPage />;
    case 'developer-test':
      return null;
    case 'developer-json-test':
      return <DeveloperTestPage />;
    case 'developer-opencode-agent-test':
      return <OpenCodeAgentTestPage />;
    case 'settings':
      return <SettingsPage onDeveloperModeChange={onDeveloperModeChange} />;
    default:
      return null;
  }
}

export default AppRouter;
