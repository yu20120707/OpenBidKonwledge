import DemoSourceStrip from '../../demo/components/DemoSourceStrip';
import { useDemoOutputSnapshot } from '../../demo/hooks/useDemoOutput';

function RiskAnalysisPage() {
  const { output: demoOutput, source } = useDemoOutputSnapshot();
  const rejectionItems = demoOutput.risk_items.rejection_items;
  const deductionItems = demoOutput.risk_items.deduction_items;

  return (
    <div className="page-stack demo-page">
      <section className="panel developer-secondary-hero">
        <div>
          <span className="section-kicker">Risk Analysis</span>
          <h2>评分/废标识别</h2>
          <p>集中展示评分项、废标项和扣分风险；当前优先读取工作区快照，缺失时展示样例结果。</p>
        </div>
        <div className="developer-secondary-accent-card">
          <span>风险摘要</span>
          <strong>{rejectionItems.length + deductionItems.length} 条风险</strong>
          <small>{source.kind === 'mock' ? '当前为样例风险，不代表已运行废标检查。' : `其中高风险 ${rejectionItems.length} 条，中风险 ${deductionItems.length} 条。`}</small>
        </div>
      </section>

      <DemoSourceStrip source={source} />

      <section className="panel developer-secondary-panel">
        <div className="settings-section-title">
          <span />
          <strong>评分项</strong>
        </div>
        <div className="demo-card-list">
          {demoOutput.scoring_items.map((item) => (
            <article className="rejection-finding-item" key={item.name}>
              <div className="rejection-finding-row">
                <div className="rejection-finding-title-wrap">
                  <span>
                    <strong>{item.name}</strong>
                    <em className="rejection-finding-severity is-low">{item.score} 分</em>
                  </span>
                  <small>{item.evidence}</small>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className="developer-secondary-grid">
        <section className="panel developer-secondary-panel">
          <div className="settings-section-title">
            <span />
            <strong>废标项</strong>
          </div>
          <div className="demo-card-list">
            {rejectionItems.map((item) => (
              <article className="rejection-finding-item is-expanded" key={item.evidence}>
                <div className="rejection-finding-row">
                  <div className="rejection-finding-title-wrap">
                    <span>
                      <strong>{item.type}</strong>
                      <em className="rejection-finding-severity is-high">{item.level}风险</em>
                    </span>
                    <small>{item.evidence}</small>
                  </div>
                </div>
                <div className="rejection-finding-detail">
                  <div className="rejection-finding-detail-block">
                    <strong>建议响应方式</strong>
                    <p>{item.suggestion}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="panel developer-secondary-panel">
          <div className="settings-section-title">
            <span />
            <strong>扣分项 / 风险项</strong>
          </div>
          <div className="demo-card-list">
            {deductionItems.map((item) => (
              <article className="rejection-finding-item is-expanded" key={item.evidence}>
                <div className="rejection-finding-row">
                  <div className="rejection-finding-title-wrap">
                    <span>
                      <strong>{item.type}</strong>
                      <em className="rejection-finding-severity is-medium">{item.level}风险</em>
                    </span>
                    <small>{item.evidence}</small>
                  </div>
                </div>
                <div className="rejection-finding-detail">
                  <div className="rejection-finding-detail-block">
                    <strong>建议响应方式</strong>
                    <p>{item.suggestion}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default RiskAnalysisPage;
