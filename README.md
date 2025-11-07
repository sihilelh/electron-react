# Electron + React + TypeScript Monorepo

A modern, production-ready boilerplate for building Electron applications with React and TypeScript in a monorepo structure.

## Features

✨ **Modern Stack**
- ⚡️ Vite for fast HMR (Hot Module Replacement)
- ⚛️ React 19 with TypeScript
- 🔒 Electron with secure IPC via contextBridge
- 📦 pnpm workspace for efficient dependency management

🏗️ **Architecture**
- 🎯 Monorepo structure with clear separation of concerns
- 🔄 Shared types between main and renderer processes
- 🛡️ Context isolation and sandbox enabled for security
- 📝 TypeScript configuration inheritance

🚀 **Developer Experience**
- 🔥 HMR for the renderer process (React)
- 🔨 Automatic rebuild for main process changes
- 🎨 ESLint configured for code quality
- 📦 electron-builder for packaging

## Project Structure

```
.
├── apps/
│   ├── main/                  # Electron main process
│   │   ├── src/
│   │   │   ├── main.ts       # Application entry point
│   │   │   └── preload.ts    # Secure IPC bridge
│   │   ├── package.json
│   │   └── tsconfig.json
│   └── renderer/              # React frontend
│       ├── src/
│       │   ├── App.tsx       # Main React component
│       │   └── main.tsx      # React entry point
│       ├── package.json
│       ├── tsconfig.json
│       └── vite.config.ts
├── shared/                    # Shared types and utilities
│   ├── types/
│   │   └── index.ts          # Type definitions
│   ├── package.json
│   └── tsconfig.json
├── tsconfig.base.json         # Base TypeScript configuration
├── electron-builder.yml       # Packaging configuration
├── pnpm-workspace.yaml        # Workspace definition
└── package.json               # Root scripts and dependencies
```

## Prerequisites

- Node.js 18+ 
- pnpm 8+

## Getting Started

### 1. Install Dependencies

```bash
pnpm install
```

This will install all dependencies across all workspaces.

### 2. Development Mode

Start the development server with HMR:

```bash
pnpm dev
```

This command will:
1. Start the Vite dev server for the renderer process (port 5173)
2. Compile the main process
3. Launch Electron with DevTools open

The renderer process will automatically reload when you make changes to React components.

### 3. Build for Production

Build all packages:

```bash
pnpm build
```

This compiles:
- TypeScript in the main process
- React app with Vite
- Type checks for shared types

### 4. Package the Application

Create a distributable package:

```bash
# Package for all platforms (based on current OS)
pnpm package

# Package for specific platform
pnpm package:win
pnpm package:mac
pnpm package:linux
```

The packaged app will be in the `dist/` directory.

## Available Scripts

### Root Level

- `pnpm dev` - Start development mode with HMR
- `pnpm build` - Build all packages for production
- `pnpm package` - Create distributable packages
- `pnpm clean` - Clean all dist folders and caches
- `pnpm lint` - Run linters across all packages
- `pnpm type-check` - Type check all packages

### Per Package

#### Main Process (`apps/main`)
- `pnpm dev` - Watch mode for TypeScript compilation
- `pnpm build` - Build main process

#### Renderer (`apps/renderer`)
- `pnpm dev` - Start Vite dev server
- `pnpm build` - Build renderer for production
- `pnpm lint` - Lint React code

#### Shared (`shared`)
- `pnpm type-check` - Type check shared types

## Adding IPC Communication

This boilerplate uses secure IPC communication with `contextBridge`. Here's how to add new IPC channels:

### 1. Define Types in `shared/types/index.ts`

```typescript
export type IPCChannel = 
  | 'app:version'
  | 'my-new-channel'  // Add your channel
  ;

export interface IPCMessages {
  'my-new-channel': {
    request: { data: string };
    response: { result: boolean };
  };
}
```

### 2. Expose API in `apps/main/src/preload.ts`

```typescript
const electronAPI: ElectronAPI = {
  platform: process.platform,
  myNewMethod: (data: string) => ipcRenderer.invoke('my-new-channel', data),
};
```

### 3. Handle in Main Process `apps/main/src/main.ts`

```typescript
import { ipcMain } from 'electron';

ipcMain.handle('my-new-channel', async (event, data) => {
  // Your logic here
  return { result: true };
});
```

### 4. Use in Renderer

```typescript
const result = await window.electronAPI.myNewMethod('test');
```

## TypeScript Configuration

The project uses a base TypeScript configuration (`tsconfig.base.json`) that is extended by each package:

- **Base**: Common compiler options and path aliases
- **Main**: Node.js specific settings with CommonJS modules
- **Renderer**: DOM types, React JSX, and ESNext modules
- **Shared**: Declaration output for type definitions

## Security Considerations

This boilerplate follows Electron security best practices:

- ✅ Context isolation enabled
- ✅ Node integration disabled in renderer
- ✅ Sandbox enabled
- ✅ IPC communication through secure contextBridge
- ✅ Remote module disabled (not used)

## Customization

### Changing App Name

1. Update `electron-builder.yml`:
   - `appId`
   - `productName`

2. Update root `package.json`:
   - `name`
   - `description`

### Adding Dependencies

Add dependencies to the appropriate workspace:

```bash
# Renderer dependencies (React, UI libraries)
pnpm --filter @workspace/renderer add package-name

# Main process dependencies (Node.js modules)
pnpm --filter @workspace/main add package-name

# Shared types (usually dev dependencies only)
pnpm --filter @workspace/shared add -D package-name

# Root dependencies (build tools, etc.)
pnpm add -D -w package-name
```

## Troubleshooting

### Port 5173 is already in use

Change the port in:
- `apps/renderer/vite.config.ts` - `server.port`
- `apps/renderer/package.json` - `dev` script port
- Root `package.json` - `dev:main` script `RENDERER_PORT`

### Electron window is blank

1. Check if the renderer dev server is running on port 5173
2. Check the console in Electron DevTools for errors
3. Verify the path in `apps/main/src/main.ts` is correct

### Type errors with shared types

1. Run `pnpm install` to ensure workspace links are set up
2. Check that `baseUrl` and `paths` in tsconfig files match
3. Restart your TypeScript server in your IDE

## Contributing

This is a boilerplate project. Feel free to customize it for your needs!

## License

MIT

## Resources

- [Electron Documentation](https://www.electronjs.org/docs/latest)
- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [pnpm Workspace](https://pnpm.io/workspaces)



