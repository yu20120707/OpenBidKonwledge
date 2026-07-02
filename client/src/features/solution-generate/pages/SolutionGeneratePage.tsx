import DemoSourceStrip from '../../demo/components/DemoSourceStrip';
import { useDemoOutputSnapshot } from '../../demo/hooks/useDemoOutput';

function SolutionGeneratePage() {
  const { output: demoOutput, source } = useDemoOutputSnapshot();
  const generated = demoOutput.solution_modules.filter((item) => item.status === '生成');
  const skipped = demoOutput.solution_modules.filter((item) => item.status !== '生成');

  return (
    <div className="page-stack demo-page">
      <section className="panel developer-secondary-hero">
        <div>
          <span className="section-kicker">Solution Generate</span>
          <h2>方案模块生成</h2>
          <p>按评分项、知识库命中和规则约束展示模块决策；当前不自动生成正文，只展示快照或样例判断。</p>
        </div>
        <div className="developer-secondary-accent-card">
          <span>生成决策</span>
          <strong>{generated.length} 生成 / {skipped.length} 不生成</strong>
          <small>{source.kind === 'mock' ? '当前为样例决策。' : '模块口径覆盖 11 类方案标签。'}</small>
        </div>
      </section>

      <DemoSourceStrip source={source} />

      <div className="developer-secondary-grid">
        <section className="panel developer-secondary-panel">
          <div className="settings-section-title">
            <span />
            <strong>生成约束</strong>
          </div>
          <div className="developer-secondary-steps">
            {demoOutput.generation_constraints.map((item, index) => (
              <article key={item}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <strong>规则命中</strong>
                  <p>{item}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="panel developer-secondary-panel">
          <div className="settings-section-title">
            <span />
            <strong>方案模块</strong>
          </div>
          <div className="demo-module-list">
            {demoOutput.solution_modules.map((module) => (
              <article className={`demo-module-row ${module.status === '生成' ? 'is-enabled' : 'is-disabled'}`} key={module.type}>
                <div>
                  <strong>{module.type}</strong>
                  <small>{module.reason}</small>
                </div>
                <span>{module.status}</span>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default SolutionGeneratePage;
