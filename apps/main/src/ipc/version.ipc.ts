import { ipcMain } from "electron";
import { IPC_CHANNELS } from "@workspace/shared";
import { VersionService } from "../services/version.service.js";

export function registerVersionHandlers(): void {
  ipcMain.handle(IPC_CHANNELS.APP_VERSION, async () => {
    return VersionService.getVersion();
  });
}
