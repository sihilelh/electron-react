export interface ElectronAPI {
  platform: NodeJS.Platform;
  invoke: <T = unknown>(channel: string, data?: unknown) => Promise<T>;
}

export interface AppConfig {
  name: string;
  version: string;
  environment: "development" | "production";
}

export type Result<T, E = Error> =
  | { success: true; data: T }
  | { success: false; error: E };
