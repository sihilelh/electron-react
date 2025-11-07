import { registerVersionHandlers } from "./version.ipc.js";

export function registerIPCHandlers(): void {
  registerVersionHandlers();
}
