import { IPC_CHANNELS } from "@workspace/shared/constants/ipc.constants";

export const getVersion = async (): Promise<string> => {
  return window.electronAPI.invoke<string>(IPC_CHANNELS.APP_VERSION);
};
