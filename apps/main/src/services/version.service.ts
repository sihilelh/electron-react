import { app } from "electron";

/**
 * Version Service
 * Provides version information for the application
 */
export class VersionService {
  /**
   * Get the current application version
   * @returns The application version string
   */
  static getVersion(): string {
    return app.getVersion();
  }
}


