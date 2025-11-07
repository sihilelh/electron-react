/**
 * Shared types and interfaces for the Electron application
 * These types are used across main, preload, and renderer processes
 */

// ============================================================================
// Electron API Types
// ============================================================================

/**
 * Electron API exposed to the renderer process via contextBridge
 * This interface defines the contract between main and renderer processes
 */
export interface ElectronAPI {
  platform: NodeJS.Platform;
  // Add more API methods here as needed
  // Example:
  // invoke: (channel: string, data?: unknown) => Promise<unknown>;
  // on: (channel: string, callback: (data: unknown) => void) => void;
}

/**
 * Global window augmentation for TypeScript support
 * This allows TypeScript to recognize window.electronAPI
 */
declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}

// ============================================================================
// IPC Channel Types
// ============================================================================

/**
 * Valid IPC channels for type-safe communication
 * Add channels here as you implement IPC features
 */
export type IPCChannel = 
  | 'app:version'
  | 'app:platform'
  // Add more channels as needed
  ;

/**
 * IPC Request/Response types
 * Define request and response shapes for each channel
 */
export interface IPCMessages {
  'app:version': {
    request: void;
    response: string;
  };
  'app:platform': {
    request: void;
    response: NodeJS.Platform;
  };
  // Add more message types as needed
}

// ============================================================================
// Application Types
// ============================================================================

/**
 * Example: Application configuration
 */
export interface AppConfig {
  name: string;
  version: string;
  environment: 'development' | 'production';
}

// ============================================================================
// Utility Types
// ============================================================================

/**
 * Example: Result type for operations that can fail
 */
export type Result<T, E = Error> =
  | { success: true; data: T }
  | { success: false; error: E };



