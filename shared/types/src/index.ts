export interface ElectronAPI {
  platform: NodeJS.Platform;
  invoke: <T = unknown>(channel: IPCChannel, data?: unknown) => Promise<T>;
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}

export type IPCChannel = "app:version" | "app:platform";

export interface IPCMessages {
  "app:version": {
    request: void;
    response: string;
  };
  "app:platform": {
    request: void;
    response: NodeJS.Platform;
  };
  // Add more message types as needed
}
export interface AppConfig {
  name: string;
  version: string;
  environment: "development" | "production";
}

export type Result<T, E = Error> =
  | { success: true; data: T }
  | { success: false; error: E };
