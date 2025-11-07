# Electron + React + TypeScript Monorepo

A modern, production-ready boilerplate for building Electron applications with React and TypeScript.

[![GitHub](https://img.shields.io/badge/GitHub-electron--react-blue?logo=github)](https://github.com/sihilelh/electron-react)

## ✨ Features

- ⚡️ **Vite** - Fast HMR and optimized builds
- ⚛️ **React 19** - Latest React with TypeScript
- 🔒 **Secure IPC** - Type-safe communication via contextBridge
- 📦 **pnpm Workspace** - Efficient monorepo management
- 🛡️ **Security First** - Context isolation and sandbox enabled
- 🎯 **Service Layer** - Clean architecture with modular IPC handlers

## 📁 Project Structure

```
apps/
  ├── main/          # Electron main process
  │   ├── src/
  │   │   ├── ipc/         # IPC handlers
  │   │   ├── services/    # Business logic
  │   │   ├── main.ts      # Entry point
  │   │   └── preload.ts   # Secure IPC bridge
  │   └── package.json
  └── renderer/      # React frontend
      ├── src/
      │   ├── services/    # API services
      │   └── app.tsx      # Main component
      └── package.json
shared/
  └── types/         # Shared TypeScript types & constants
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- pnpm 8+

### Install & Run

```bash
# Install dependencies
pnpm install

# Start development (with HMR)
pnpm dev

# Build for production
pnpm build

# Package the app
pnpm package
```

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development with HMR |
| `pnpm build` | Build all packages for production |
| `pnpm package` | Create distributable (current OS) |
| `pnpm package:win` | Package for Windows |
| `pnpm package:mac` | Package for macOS |
| `pnpm package:linux` | Package for Linux |
| `pnpm lint` | Run linters across all packages |
| `pnpm type-check` | Type check all packages |
| `pnpm clean` | Clean dist folders and caches |

## 🔌 Adding IPC Communication

This boilerplate uses a generic IPC pattern with type safety and constants. Here's how to add new channels:

### 1. Define channel constant

Add your channel to `shared/types/src/constants/ipc.constants.ts`:

```typescript
export const IPC_CHANNELS = {
  APP_VERSION: "app:version",
  YOUR_CHANNEL: "your:channel",  // Add here
} as const;
```

### 2. Register channel in preload

Add to `validChannels` array in `apps/main/src/preload.ts`:

```typescript
const validChannels: string[] = [
  IPC_CHANNELS.APP_VERSION,
  IPC_CHANNELS.YOUR_CHANNEL,  // Add here
];
```

### 3. Create service (optional but recommended)

Create a service in `apps/main/src/services/your.service.ts`:

```typescript
export class YourService {
  static async doSomething(data: string): Promise<Result> {
    // Your business logic here
    return { success: true, data: "result" };
  }
}
```

### 4. Create IPC handler

Create handler in `apps/main/src/ipc/your.ipc.ts`:

```typescript
import { ipcMain } from "electron";
import { IPC_CHANNELS } from "@workspace/shared/constants/ipc.constants";
import { YourService } from "../services/your.service";

export function registerYourHandlers(): void {
  ipcMain.handle(IPC_CHANNELS.YOUR_CHANNEL, async (event, data) => {
    return YourService.doSomething(data);
  });
}
```

Register in `apps/main/src/ipc/ipc.ts`:

```typescript
import { registerYourHandlers } from "./your.ipc";

export function registerIPCHandlers(): void {
  registerVersionHandlers();
  registerYourHandlers();  // Add here
}
```

### 5. Use in renderer

Create a service in `apps/renderer/src/services/your.service.ts`:

```typescript
import { IPC_CHANNELS } from "@workspace/shared/constants/ipc.constants";

export const doSomething = async (data: string): Promise<Result> => {
  return window.electronAPI.invoke<Result>(IPC_CHANNELS.YOUR_CHANNEL, data);
};
```

Use in your component:

```typescript
import { doSomething } from "./services/your.service";

const result = await doSomething("test");
```

## 🔧 Customization

### App Name & ID

Edit `electron-builder.yml`:

```yaml
appId: com.yourcompany.appname
productName: Your App Name
```

Edit root `package.json`:

```json
{
  "name": "your-app-name",
  "description": "Your description"
}
```

### Adding Dependencies

```bash
# Renderer (React/UI libraries)
pnpm --filter @workspace/renderer add package-name

# Main process (Node.js modules)
pnpm --filter @workspace/main add package-name

# Shared types (dev dependencies)
pnpm --filter @workspace/shared add -D package-name

# Root (build tools)
pnpm add -D -w package-name
```

## 🔐 Security

Built with Electron security best practices:

- ✅ Context isolation enabled
- ✅ Node integration disabled in renderer
- ✅ Sandbox enabled
- ✅ Secure IPC via contextBridge with channel validation
- ✅ DevTools only in development

## 📚 Resources

- [Electron Documentation](https://www.electronjs.org/docs/latest)
- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [pnpm Workspaces](https://pnpm.io/workspaces)

## 📄 License

MIT

---

**Made with ❤️ by [sihilelh](https://github.com/sihilelh)**
