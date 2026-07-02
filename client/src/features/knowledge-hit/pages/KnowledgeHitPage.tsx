import { useEffect, useState } from 'react';
import type { DemoKnowledgeCard, DemoKnowledgeCategory } from '../../../demo-data/types';
import DemoSourceStrip from '../../demo/components/DemoSourceStrip';
import { useDemoOutputSnapshot } from '../../demo/hooks/useDemoOutput';

const knowledgeCategories: DemoKnowledgeCategory[] = [
  '技术方案',
  '实施方案',
  '售后服务方案',
  '培训方案',
  '运维方案',
  '安全方案',
  '数据迁移方案',
  '国产化适配方案',
  '硬件集成方案',
  '项目管理方案',
  '验收方案',
];

function inferKnowledgeCategory(text: string): DemoKnowledgeCategory {
  return knowledgeCategories.find((category) => text.includes(category.replace('方案', ''))) || '技术方案';
}

function KnowledgeHitPage() {
  const { output: demoOutput, source } = useDemoOutputSnapshot();
  const [workspaceCards, setWorkspaceCards] = useState<DemoKnowledgeCard[] | null>(null);
  const [loadingWorkspaceCards, setLoadingWorkspaceCards] = useState(false);

  useEffect(() => {
    let canceled = false;
    const knowledgeBase = window.yibiao?.knowledgeBase;
    if (!knowledgeBase?.list || !knowledgeBase.readItems) return;
    const listKnowledgeBase = knowledgeBase.list;
    const readKnowledgeItems = knowledgeBase.readItems;
    const subscribeKnowledgeEvent = knowledgeBase.onEvent;

    async function loadWorkspaceCards() {
      setLoadingWorkspaceCards(true);
      try {
        const index = await listKnowledgeBase();
        const successfulDocuments = index.documents.filter((document) => document.status === 'success').slice(0, 8);
        const cardsByDocument = await Promise.all(successfulDocuments.map(async (document) => {
          const items = await readKnowledgeItems(document.id).catch(() => []);
          return items.slice(0, 4).map((item, indexInDocument): DemoKnowledgeCard => {
            const text = `${item.title} ${item.resume} ${item.content}`;
            return {
              card_id: item.id || `${document.id}_${indexInDocument + 1}`,
              category: inferKnowledgeCategory(text),
              title: item.title || document.file_name,
              hit_reason: item.resume || item.content.slice(0, 80) || '来自当前知识库已完成文档的知识条目。',
              applicable_conditions: [item.resume || '当前项目资料与该知识条目语义相关', `来源文档：${item.source_file || document.file_name}`],
              not_applicable_conditions: ['未完成匹配的知识库文档不进入本页结果', '与当前项目无关的条目需人工剔除'],
              source_file: item.source_file || document.file_name,
            };
          });
        }));
        if (!canceled) setWorkspaceCards(cardsByDocument.flat());
      } catch {
        if (!canceled) setWorkspaceCards(null);
      } finally {
        if (!canceled) setLoadingWorkspaceCards(false);
      }
    }

    void loadWorkspaceCards();
    const unsubscribe = subscribeKnowledgeEvent?.(() => {
      void loadWorkspaceCards();
    });

    return () => {
      canceled = true;
      unsubscribe?.();
    };
  }, []);

  const cards = workspaceCards?.length ? workspaceCards : demoOutput.matched_knowledge_cards;

  return (
    <div className="page-stack demo-page">
      <section className="panel developer-secondary-hero">
        <div>
          <span className="section-kicker">Knowledge Hit</span>
          <h2>知识库命中</h2>
          <p>展示历史方案知识卡片命中结果，第一版先 mock 命中，后续接入现有知识库条目和匹配链路。</p>
        </div>
        <div className="developer-secondary-accent-card">
          <span>命中卡片</span>
          <strong>{cards.length} 张</strong>
          <small>{workspaceCards?.length ? '优先展示当前知识库已完成文档中的知识条目。' : '当前回退展示样例知识卡片。'}</small>
        </div>
      </section>

      <DemoSourceStrip source={source} />

      <section className="panel developer-secondary-panel">
        <div className="settings-section-title">
          <span />
          <strong>命中知识卡片</strong>
        </div>
        <div className="demo-inline-note">
          {loadingWorkspaceCards ? '正在读取当前知识库条目...' : workspaceCards?.length ? '当前结果来自知识库成功文档；未启动新的 AI/RAG 任务。' : '暂无可读取的成功知识库文档，当前展示样例卡片。'}
        </div>
        <div className="demo-card-grid">
          {cards.map((card) => (
            <article className="knowledge-item-card" key={card.card_id}>
              <code className="knowledge-entity-id">{card.card_id}</code>
              <strong>{card.title}</strong>
              <p>{card.hit_reason}</p>
              <div className="demo-tag-row">
                <span>{card.category}</span>
                <span>{card.source_file}</span>
              </div>
              <div className="demo-condition-grid">
                <div>
                  <b>适用条件</b>
                  {card.applicable_conditions.map((item) => <small key={item}>{item}</small>)}
                </div>
                <div>
                  <b>不适用条件</b>
                  {card.not_applicable_conditions.map((item) => <small key={item}>{item}</small>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default KnowledgeHitPage;
