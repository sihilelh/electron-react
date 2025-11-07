import { contextBridge } from 'electron';
// import { ipcRenderer } from 'electron'; // Uncomment when adding IPC methods

/**
 * Preload script for secure IPC communication
 * This script runs in a context that has access to both Node.js and the renderer
 * Use contextBridge to expose APIs to the renderer process securely
 */

// Define the API type for better TypeScript support
export interface ElectronAPI {
  // Example API methods
  platform: NodeJS.Platform;
  // Add more methods as needed
  // invoke: (channel: string, data?: unknown) => Promise<unknown>;
  // on: (channel: string, callback: (data: unknown) => void) => void;
}

// Expose protected methods that allow the renderer process to use ipcRenderer
const electronAPI: ElectronAPI = {
  platform: process.platform,
  
  // Example: Bidirectional communication
  // invoke: (channel: string, data?: unknown) => {
  //   // Whitelist channels for security
  //   const validChannels = ['example-channel'];
  //   if (validChannels.includes(channel)) {
  //     return ipcRenderer.invoke(channel, data);
  //   }
  //   throw new Error(`Invalid channel: ${channel}`);
  // },
  
  // Example: Renderer to Main (one-way)
  // send: (channel: string, data: unknown) => {
  //   const validChannels = ['example-send'];
  //   if (validChannels.includes(channel)) {
  //     ipcRenderer.send(channel, data);
  //   }
  // },
  
  // Example: Main to Renderer (listener)
  // on: (channel: string, callback: (data: unknown) => void) => {
  //   const validChannels = ['example-event'];
  //   if (validChannels.includes(channel)) {
  //     ipcRenderer.on(channel, (_, data) => callback(data));
  //   }
  // },
};

// Expose the API to the renderer process
contextBridge.exposeInMainWorld('electronAPI', electronAPI);

// Type declaration for the renderer process (will be moved to shared types)
declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}

