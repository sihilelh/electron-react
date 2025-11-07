import { registerVersionHandlers } from "./version.ipc";

export function registerIPCHandlers(): void {
  registerVersionHandlers();
}
