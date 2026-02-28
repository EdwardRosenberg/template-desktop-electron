# Template Desktop Electron

A Hello World desktop application built with Electron 35 targeting Windows.

This template is derived from [template-base](https://github.com/EdwardRosenberg/template-base) and demonstrates a minimal Electron application with secure defaults.

## Prerequisites

- Node.js 22 or higher
- npm 10+

## Getting Started

Install dependencies:

```bash
npm install
```

## Running the Application

```bash
npm start
```

This launches the Electron app in development mode.

## Testing

Run all tests:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

## Linting

```bash
npm run lint
```

Fix auto-fixable issues:

```bash
npm run lint:fix
```

## Building for Windows

Build a Windows installer (NSIS):

```bash
npm run build
```

Build an unpacked directory (faster, useful for testing):

```bash
npm run build:dir
```

Build artifacts are output to the `dist/` directory.

## Project Structure

```
.
├── src/
│   ├── main.js                 # Electron main process entry point
│   ├── preload.js              # Preload script (contextBridge API)
│   └── renderer/
│       ├── index.html          # Main window HTML
│       ├── renderer.js         # Renderer process script
│       └── styles.css          # Application styles
├── tests/
│   └── app.test.js             # Unit and structure tests (Vitest)
├── build/
│   └── icon.ico                # Application icon (add your own)
├── package.json                # npm project configuration
├── electron-builder.yml        # electron-builder packaging config
├── vitest.config.js            # Vitest test runner configuration
└── README.md                   # This file
```

## Architecture

### Process Model

Electron uses a multi-process architecture:

- **Main process** (`src/main.js`) — Creates windows, manages app lifecycle, handles system-level operations. Runs in a Node.js environment.
- **Preload script** (`src/preload.js`) — Bridges the main and renderer processes. Exposes a safe API via `contextBridge`.
- **Renderer process** (`src/renderer/`) — Renders the UI in a Chromium browser window. Has no direct access to Node.js APIs.

### Security Defaults

This template follows Electron security best practices:

- `contextIsolation: true` — Renderer cannot access Node.js globals
- `nodeIntegration: false` — No `require()` in renderer scripts
- `sandbox: true` — Renderer process runs in a sandboxed environment
- Content Security Policy meta tag in `index.html`
- All IPC communication goes through the preload `contextBridge`

## Technology Stack

- **Electron**: 35
- **Node.js**: 22+
- **Build Tool**: electron-builder (NSIS installer for Windows)
- **Testing**: Vitest
- **Linting**: ESLint 9
- **Target Platform**: Windows (x64)

## CI/CD

This template uses GitHub Actions for continuous integration. The CI workflow automatically runs on pushes and pull requests to the `main` branch.

The workflow:
- Installs dependencies (`npm ci`)
- Runs linting (`npm run lint`)
- Runs tests (`npm test`)
- Uses Node.js 22 with the latest npm
- Leverages a reusable workflow from [template-base](https://github.com/EdwardRosenberg/template-base)

## Configuration Files

This repository includes several configuration files:

- `.editorconfig`: Defines coding styles for various file types
- `.gitignore`: Comprehensive gitignore for Node.js, Electron, and common IDEs
- `.github/dependabot.yml`: Automated dependency updates for GitHub Actions and npm
- `.github/workflows/ci.yml`: Continuous Integration workflow
- `electron-builder.yml`: Windows packaging configuration

## Contributing

Please see the pull request template for contribution guidelines.

## License

<!-- Add your license information here -->

