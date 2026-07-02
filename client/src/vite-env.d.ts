/// <reference types="vite/client" />

import type { ClientBridge } from './shared/types';

declare global {
  interface Window {
    yibiao?: ClientBridge;
    yibiaoClient?: {
      appName: string;
      platform: string;
    };
  }
}

export {};
