import { app, BrowserWindow } from "electron";
import path from "node:path";
import { registerIPCHandlers } from "./ipc/ipc";
import { setupApplicationMenu } from "./misc/menu";

// __dirname is available in CommonJS (esbuild output)
// Declare it for TypeScript when source is ESM
declare const __dirname: string;

let mainWindow: BrowserWindow | null = null;

const createWindow = (): void => {
  // Get the correct paths for production vs development
  const isDev = process.env.NODE_ENV === "development";

  // In production (packaged), app.getAppPath() returns the path to app.asar or unpacked app
  // In development, it returns the project root
  const appPath = app.getAppPath();

  // Preload path: in both dev and production, it's alongside main.js
  const preloadPath = isDev
    ? path.join(__dirname, "preload.js")
    : path.join(appPath, "apps/main/dist/preload.js");
  const iconPath = isDev
    ? path.join(__dirname, "resources/icon.ico")
    : path.join(appPath, "resources/icon.ico");

  // Create the browser window
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    icon: iconPath,
    webPreferences: {
      preload: preloadPath,
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      devTools: isDev, // Enable DevTools only in development
    },
  });

  // Load the appropriate URL based on environment
  if (isDev) {
    // Development: Load from Vite dev server
    const rendererPort = process.env.RENDERER_PORT || "5173";
    mainWindow.loadURL(`http://localhost:${rendererPort}`);
  } else {
    // Production: Load from built files
    const rendererPath = path.join(appPath, "apps/renderer/dist/index.html");
    mainWindow.loadFile(rendererPath);
  }

  // Emitted when the window is closed
  mainWindow.on("closed", () => {
    mainWindow = null;
  });
};

// This method will be called when Electron has finished initialization
app.whenReady().then(() => {
  setupApplicationMenu();
  registerIPCHandlers();
  createWindow();

  // On macOS it's common to re-create a window when dock icon is clicked
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Quit when all windows are closed, except on macOS
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});
