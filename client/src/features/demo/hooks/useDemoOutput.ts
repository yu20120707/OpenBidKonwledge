import { useCallback, useEffect, useState } from 'react';
import { buildDemoSnapshotFromWorkspace, demoMockSourceMeta } from '../../../demo-data/adapters';
import { demoSampleOutput } from '../../../demo-data/sampleOutput';
import type { DemoOutputSnapshot } from '../../../demo-data/types';

const initialSnapshot: DemoOutputSnapshot = {
  output: demoSampleOutput,
  source: demoMockSourceMeta,
};

async function readWorkspaceSnapshot() {
  const bridge = window.yibiao;
  if (!bridge?.technicalPlan?.loadState) return initialSnapshot;

  const [technicalPlan, knowledgeIndex] = await Promise.all([
    bridge.technicalPlan.loadState().catch(() => null),
    bridge.knowledgeBase?.list ? bridge.knowledgeBase.list().catch(() => null) : Promise.resolve(null),
  ]);

  return buildDemoSnapshotFromWorkspace(technicalPlan, knowledgeIndex);
}

export function useDemoOutputController() {
  const [snapshot, setSnapshot] = useState<DemoOutputSnapshot>(initialSnapshot);

  const reload = useCallback(async () => {
    const nextSnapshot = await readWorkspaceSnapshot();
    setSnapshot(nextSnapshot);
    return nextSnapshot;
  }, []);

  useEffect(() => {
    let canceled = false;

    readWorkspaceSnapshot().then((nextSnapshot) => {
      if (!canceled) setSnapshot(nextSnapshot);
    }).catch(() => undefined);

    return () => {
      canceled = true;
    };
  }, []);

  return { snapshot, reload };
}

export function useDemoOutputSnapshot() {
  return useDemoOutputController().snapshot;
}

export async function reloadDemoOutputSnapshot() {
  return readWorkspaceSnapshot();
}

export function useDemoOutput() {
  return useDemoOutputSnapshot().output;
}
