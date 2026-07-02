import DemoSourceStrip from '../../demo/components/DemoSourceStrip';
import { useDemoOutputSnapshot } from '../../demo/hooks/useDemoOutput';
import type { DemoSampleOutput } from '../../../demo-data/types';

const profileLabels: Record<keyof DemoSampleOutput['project_profile'], string> = {
  project_name: '项目名称',
  project_code: '项目编号',
  industry: '行业',
  project_type: '项目类型',
  purchase_type: '采购类型',
  buyer_focus: '甲方关注点',
  service_term: '服务周期',
  has_software: '包含软件',
  has_hardware: '包含硬件',
  has_data_migration: '包含数据迁移',
  requires_localization: '国产化/信创',
};

function formatValue(value: string | boolean) {
  if (typeof value === 'boolean') {
    return value ? '是' : '否';
  }
  return value;
}

function TenderAnalysisPage() {
  const { output: demoOutput, source } = useDemoOutputSnapshot();
  const profile = demoOutput.project_profile;

  return (
    <div className="page-stack demo-page">
      <section className="panel developer-secondary-hero">
        <div>
          <span className="section-kicker">Tender Analysis</span>
          <h2>招标文件解析</h2>
          <p>展示当前工作区只读快照或样例解析结果；本页不自动启动新的招标分析任务。</p>
        </div>
        <div className="developer-secondary-accent-card">
          <span>解析状态</span>
          <strong>{source.kind === 'mock' ? '样例项目画像' : '只读项目画像'}</strong>
          <small>字段口径对齐后续 JSON 输出结构，缺失部分回退样例数据。</small>
        </div>
      </section>

      <DemoSourceStrip source={source} />

      <div className="developer-secondary-grid">
        <section className="panel developer-secondary-panel">
          <div className="settings-section-title">
            <span />
            <strong>项目画像</strong>
          </div>
          <div className="demo-field-grid">
            {(Object.keys(profile) as Array<keyof typeof profile>).map((key) => (
              <article key={key} className="knowledge-stat-card">
                <span>{profileLabels[key]}</span>
                <strong>{formatValue(profile[key])}</strong>
              </article>
            ))}
          </div>
        </section>

        <section className="panel developer-secondary-panel">
          <div className="settings-section-title">
            <span />
            <strong>技术与服务需求</strong>
          </div>
          <div className="developer-secondary-steps">
            {demoOutput.technical_requirements.map((item, index) => (
              <article key={item}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <strong>需求识别</strong>
                  <p>{item}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default TenderAnalysisPage;
