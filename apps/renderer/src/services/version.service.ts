import { IPC_CHANNELS } from "@workspace/shared/constants/ipc.constants";
import type { ElectronAPI } from "@workspace/shared";

export const getVersion = async (): Promise<string> => {
  return (window.electronAPI as ElectronAPI).invoke<string>(
    IPC_CHANNELS.APP_VERSION
  );
};
