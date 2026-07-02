import type { DemoDataSourceMeta } from '../../../demo-data/types';

interface DemoSourceStripProps {
  source: DemoDataSourceMeta;
}

function formatTime(value: string | undefined) {
  if (!value) return '暂无';
  const time = new Date(value);
  if (Number.isNaN(time.getTime())) return '暂无';
  return time.toLocaleString('zh-CN', { hour12: false });
}

function DemoSourceStrip({ source }: DemoSourceStripProps) {
  return (
    <section className="panel demo-source-strip">
      <div>
        <span>数据来源</span>
        <strong>{source.label}</strong>
        <small>{source.description}</small>
      </div>
      <div className="demo-source-strip-meta">
        <span>快照时间：{formatTime(source.updatedAt)}</span>
        <span>解析任务：{source.successfulBidTaskCount} 项</span>
        <span>知识文档：{source.completedKnowledgeDocumentCount} 个</span>
      </div>
    </section>
  );
}

export default DemoSourceStrip;
