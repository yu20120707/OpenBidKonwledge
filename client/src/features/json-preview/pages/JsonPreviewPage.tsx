import { useToast } from '../../../shared/ui';
import { useDemoOutputSnapshot } from '../../demo/hooks/useDemoOutput';

function JsonPreviewPage() {
  const { showToast } = useToast();
  const { output: demoOutput, source } = useDemoOutputSnapshot();
  const demoJsonPayload = {
    _demo_source: source,
    ...demoOutput,
  };
  const demoJsonText = JSON.stringify(demoJsonPayload, null, 2);

  const fallbackCopyJson = () => {
    const textarea = document.createElement('textarea');
    textarea.value = demoJsonText;
    textarea.setAttribute('readonly', 'true');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand('copy');
    textarea.remove();
    return copied;
  };

  const copyJson = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(demoJsonText);
      } else if (!fallbackCopyJson()) {
        throw new Error('copy command failed');
      }
      showToast('JSON 已复制', 'success');
    } catch {
      if (fallbackCopyJson()) {
        showToast('JSON 已复制', 'success');
        return;
      }
      showToast('复制失败，请手动选择内容复制', 'error');
    }
  };

  const exportJson = () => {
    const blob = new Blob([demoJsonText], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = source.kind === 'mock' ? 'ai-bid-demo-mock-output.json' : 'ai-bid-demo-workspace-output.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast('JSON 已导出', 'success');
  };

  return (
    <div className="page-stack demo-page">
      <section className="panel developer-secondary-hero">
        <div>
          <span className="section-kicker">JSON Preview</span>
          <h2>JSON输出预览</h2>
          <p>这是本 Demo 最核心的交付物，用来说明 B 团队可向 A 团队提供结构化 AI 能力结果。</p>
        </div>
        <div className="developer-secondary-accent-card">
          <span>数据来源</span>
          <strong>{source.label}</strong>
          <small>{source.description}</small>
        </div>
      </section>

      <section className="panel developer-secondary-panel demo-json-panel">
        <div className="analysis-result-head">
          <div>
            <strong>结构化输出</strong>
            <span>{source.kind === 'mock' ? '当前为稳定演示数据。' : '当前包含现有工作区只读快照。'} JSON 顶层包含 `_demo_source`，用于区分样例结果和工作区快照。</span>
          </div>
          <div className="demo-json-actions">
            <button type="button" className="secondary-action" onClick={() => void copyJson()}>复制 JSON</button>
            <button type="button" className="primary-action" onClick={exportJson}>导出 JSON</button>
          </div>
        </div>
        <pre className="demo-json-code">{demoJsonText}</pre>
      </section>
    </div>
  );
}

export default JsonPreviewPage;
