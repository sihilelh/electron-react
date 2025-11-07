export interface ElectronAPI {
  platform: NodeJS.Platform;
  invoke: <T = unknown>(channel: string, data?: unknown) => Promise<T>;
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}
