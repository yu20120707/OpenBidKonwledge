import { useEffect, useState } from 'react';
import { isLibreOfficeRequiredMessage, useDocumentParseNotice, useToast } from '../../../shared/ui';
import type { SectionId } from '../../../shared/types/navigation';
import { useDemoOutputController } from '../hooks/useDemoOutput';

interface DemoHomePageProps {
  onSectionChange: (section: SectionId) => void;
}

const demoSteps = [
  { id: 'upload', title: '上传招标文件', text: '选择招标文件并进入演示流程。' },
  { id: 'parse', title: '招标文件解析', text: '识别项目画像、采购类型和核心需求。' },
  { id: 'risk', title: '评分/废标识别', text: '提取评分项、废标项和扣分风险。' },
  { id: 'knowledge', title: '知识库命中', text: '匹配历史方案知识卡片和适用条件。' },
  { id: 'solution', title: '方案模块生成', text: '按规则生成候选方案模块。' },
  { id: 'json', title: 'JSON 输出预览', text: '形成可交付给 A 团队调用的结构化结果。' },
];

const demoKnowledgeFolderName = '演示知识库资料';

function formatCount(value: number | undefined) {
  if (!value) return '暂无';
  return `${value.toLocaleString('zh-CN')} 字符`;
}

function formatTime(value: string | undefined) {
  if (!value) return '暂无';
  const time = new Date(value);
  if (Number.isNaN(time.getTime())) return '暂无';
  return time.toLocaleString('zh-CN', { hour12: false });
}

function DemoHomePage({ onSectionChange }: DemoHomePageProps) {
  const { snapshot, reload } = useDemoOutputController();
  const { output, source } = snapshot;
  const { showToast } = useToast();
  const { showDocumentParseNotice } = useDocumentParseNotice();
  const [importingTender, setImportingTender] = useState(false);
  const [importingKnowledge, setImportingKnowledge] = useState(false);
  const [refreshingSnapshot, setRefreshingSnapshot] = useState(false);
  const enabledModuleCount = output.solution_modules.filter((module) => module.status === '生成').length;
  const readinessItems = [
    {
      title: '招标文件',
      ready: Boolean(source.tenderFileName),
      detail: source.tenderFileName ? '已读取工作区招标文件' : '可先选择招标文件，或继续使用静态演示数据',
    },
    {
      title: '招标解析',
      ready: source.successfulBidTaskCount > 0,
      detail: source.successfulBidTaskCount > 0 ? `已完成 ${source.successfulBidTaskCount} 项解析任务` : '暂无已完成解析任务，页面会回退 Demo 数据',
    },
    {
      title: '知识库',
      ready: source.completedKnowledgeDocumentCount > 0,
      detail: source.completedKnowledgeDocumentCount > 0 ? `已完成 ${source.completedKnowledgeDocumentCount} 个知识文档` : '暂无已完成知识文档，命中卡片使用样例库',
    },
    {
      title: '方案模块',
      ready: enabledModuleCount > 0,
      detail: `当前可生成 ${enabledModuleCount} 类方案模块`,
    },
    {
      title: 'JSON 输出',
      ready: true,
      detail: '结构化输出始终可预览、复制和导出',
    },
  ];

  useEffect(() => {
    const unsubscribe = window.yibiao?.knowledgeBase?.onEvent?.(() => {
      void reload();
    });
    return () => {
      unsubscribe?.();
    };
  }, [reload]);

  const importTenderForDemo = async () => {
    const importer = window.yibiao?.technicalPlan?.importTenderDocument;
    if (!importer) {
      showToast('当前环境未连接文件导入能力，继续使用静态演示数据。', 'info');
      return;
    }

    try {
      setImportingTender(true);
      const result = await importer();
      if (!result?.success) {
        const message = result?.message || '未导入文件';
        if (isLibreOfficeRequiredMessage(message)) {
          showDocumentParseNotice(message);
          return;
        }
        showToast(message, message === '已取消选择' ? 'info' : 'error');
        return;
      }

      await reload();
      showToast(result.message || '招标文件已导入，Demo 数据已刷新。', 'success');
    } catch (error) {
      const message = error instanceof Error ? error.message : '招标文件导入失败';
      if (isLibreOfficeRequiredMessage(message)) {
        showDocumentParseNotice(message);
        return;
      }
      showToast(message, 'error');
    } finally {
      setImportingTender(false);
    }
  };

  const importKnowledgeForDemo = async () => {
    const knowledgeBase = window.yibiao?.knowledgeBase;
    if (!knowledgeBase?.list || !knowledgeBase.uploadDocuments) {
      showToast('当前环境未连接知识库导入能力，继续使用样例知识卡片。', 'info');
      return;
    }

    try {
      setImportingKnowledge(true);
      const index = await knowledgeBase.list();
      let targetFolder = index.folders.find((folder) => folder.name === demoKnowledgeFolderName) || index.folders[0];
      if (!targetFolder) {
        if (!knowledgeBase.createFolder) {
          showToast('请先在知识库页面创建文件夹。', 'info');
          return;
        }
        targetFolder = await knowledgeBase.createFolder(demoKnowledgeFolderName);
      }

      const result = await knowledgeBase.uploadDocuments(targetFolder.id);
      if (!result?.success) {
        const message = result?.message || '未选择知识库文档';
        if (isLibreOfficeRequiredMessage(message)) {
          showDocumentParseNotice(message);
          return;
        }
        showToast(message, message === '已取消选择' ? 'info' : 'error');
        return;
      }

      await reload();
      showToast(result.message || '知识资料已加入处理任务，完成后会自动刷新 Demo 快照。', 'success');
    } catch (error) {
      const message = error instanceof Error ? error.message : '知识资料导入失败';
      if (isLibreOfficeRequiredMessage(message)) {
        showDocumentParseNotice(message);
        return;
      }
      showToast(message, 'error');
    } finally {
      setImportingKnowledge(false);
    }
  };

  const refreshDemoSnapshot = async () => {
    try {
      setRefreshingSnapshot(true);
      await reload();
      showToast('Demo 工作区快照已刷新。', 'success');
    } catch {
      showToast('刷新 Demo 工作区快照失败，继续使用当前数据。', 'error');
    } finally {
      setRefreshingSnapshot(false);
    }
  };

  return (
    <div className="page-stack developer-secondary-demo-page">
      <section className="panel developer-secondary-hero">
        <div>
          <span className="section-kicker">AI Bid Demo</span>
          <h2>一键演示</h2>
          <p>围绕招标文件解析、风险识别、知识库命中、方案模块生成和结构化 JSON 输出搭建第一版演示路径。</p>
        </div>
        <div className="developer-secondary-accent-card">
          <span>数据来源</span>
          <strong>{source.label}</strong>
          <small>{source.description}</small>
        </div>
      </section>

      <section className="panel developer-secondary-panel">
        <div className="settings-section-title">
          <span />
          <strong>接入状态</strong>
        </div>
        <div className="demo-field-grid">
          <article className="knowledge-stat-card">
            <span>技术方案工作区</span>
            <strong>{source.technicalPlanConnected ? '已连接' : '未连接'}</strong>
          </article>
          <article className="knowledge-stat-card">
            <span>已完成解析任务</span>
            <strong>{source.successfulBidTaskCount} 项</strong>
          </article>
          <article className="knowledge-stat-card">
            <span>知识库索引</span>
            <strong>{source.knowledgeBaseConnected ? '已连接' : '未连接'}</strong>
          </article>
          <article className="knowledge-stat-card">
            <span>已完成知识文档</span>
            <strong>{source.completedKnowledgeDocumentCount} 个</strong>
          </article>
        </div>
        <div className="demo-tag-row">
          {source.notes.map((note) => <span key={note}>{note}</span>)}
        </div>
        <div className="demo-refresh-row">
          <span>快照时间：{formatTime(source.updatedAt)}</span>
          <button type="button" className="secondary-action" onClick={() => void refreshDemoSnapshot()} disabled={refreshingSnapshot}>
            {refreshingSnapshot ? '刷新中...' : '刷新工作区快照'}
          </button>
        </div>
      </section>

      <section className="panel developer-secondary-panel">
        <div className="settings-section-title">
          <span />
          <strong>演示输入</strong>
        </div>
        <div className="demo-import-card">
          <div>
            <strong>{source.tenderFileName || '尚未导入招标文件'}</strong>
            <p>
              {source.tenderFileName
                ? '当前 Demo 快照已读取技术方案工作区中的招标文件，后续页面会优先使用已有工作区结果覆盖静态演示数据。'
                : '可选择一份招标文件导入到现有技术方案工作区；导入后只刷新 Demo 快照，不自动启动 AI 解析任务。'}
            </p>
            {source.tenderFileName && (
              <div className="demo-import-summary">
                <span>解析方式：{source.tenderParserLabel || '暂无'}</span>
                <span>Markdown：{formatCount(source.tenderMarkdownChars)}</span>
                <span>导入时间：{formatTime(source.tenderImportedAt)}</span>
              </div>
            )}
          </div>
          <div className="demo-import-actions">
            {source.tenderFileName && (
              <button type="button" className="secondary-action" onClick={() => onSectionChange('tender-analysis')}>
                查看解析结果
              </button>
            )}
            <button type="button" className="primary-action" onClick={() => void importTenderForDemo()} disabled={importingTender}>
              {importingTender ? '导入中...' : source.tenderFileName ? '替换招标文件' : '选择招标文件'}
            </button>
          </div>
        </div>
        <div className="demo-import-card">
          <div>
            <strong>知识库资料导入</strong>
            <p>
              选择历史投标文件、方案文档或运维资料后，复用现有知识库链路自动解析、切分、落库和匹配；Demo 只刷新状态，不在 Renderer 读取本地文件。
            </p>
            <div className="demo-import-summary">
              <span>当前索引：{source.knowledgeBaseConnected ? '已连接' : '未连接'}</span>
              <span>已完成文档：{source.completedKnowledgeDocumentCount} 个</span>
              <span>处理方式：Main 侧知识库任务</span>
            </div>
          </div>
          <div className="demo-import-actions">
            <button type="button" className="secondary-action" onClick={() => onSectionChange('knowledge-hit')}>
              查看知识命中
            </button>
            <button type="button" className="primary-action" onClick={() => void importKnowledgeForDemo()} disabled={importingKnowledge}>
              {importingKnowledge ? '选择中...' : '导入知识资料'}
            </button>
          </div>
        </div>
      </section>

      <section className="panel developer-secondary-panel">
        <div className="settings-section-title">
          <span />
          <strong>演示就绪检查</strong>
        </div>
        <div className="demo-readiness-grid">
          {readinessItems.map((item) => (
            <article className={item.ready ? 'is-ready' : 'is-pending'} key={item.title}>
              <span>{item.ready ? '就绪' : '待补充'}</span>
              <strong>{item.title}</strong>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="panel developer-secondary-panel">
        <div className="settings-section-title">
          <span />
          <strong>演示流程</strong>
        </div>
        <div className="developer-secondary-steps">
          {demoSteps.map((step, index) => (
            <article key={step.id}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <strong>{step.title}</strong>
                <p>{step.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="panel developer-secondary-panel developer-secondary-preview">
        <div className="settings-section-title">
          <span />
          <strong>下一步</strong>
        </div>
        <div className="developer-secondary-preview-list">
          <button type="button" className="secondary-action" onClick={() => onSectionChange('tender-analysis')}>招标文件解析</button>
          <button type="button" className="secondary-action" onClick={() => onSectionChange('risk-analysis')}>评分/废标识别</button>
          <button type="button" className="secondary-action" onClick={() => onSectionChange('knowledge-hit')}>知识库命中</button>
          <button type="button" className="secondary-action" onClick={() => onSectionChange('solution-generate')}>方案模块生成</button>
          <button type="button" className="primary-action" onClick={() => onSectionChange('json-preview')}>查看 JSON 输出</button>
        </div>
      </section>
    </div>
  );
}

export default DemoHomePage;
