import { contextBridge, ipcRenderer } from "electron";
import { ElectronAPI, IPCChannel } from "@workspace/shared";
import { IPC_CHANNELS } from "@workspace/shared/constants/ipc.constants";

const validChannels: IPCChannel[] = [
  IPC_CHANNELS.APP_VERSION,
  IPC_CHANNELS.APP_PLATFORM,
];

const electronAPI: ElectronAPI = {
  platform: process.platform,
  invoke: async <T = unknown>(
    channel: IPCChannel,
    data?: unknown
  ): Promise<T> => {
    if (validChannels.includes(channel)) {
      return ipcRenderer.invoke(channel, data);
    }
    throw new Error(`Invalid IPC channel: ${channel}`);
  },
};

contextBridge.exposeInMainWorld("electronAPI", electronAPI);
