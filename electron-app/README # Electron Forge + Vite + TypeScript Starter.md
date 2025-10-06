# Electron Forge + Vite + TypeScript Starter

Minimal, production-ready Electron app scaffolded with:
- Electron Forge (makers for Windows/macOS/Linux)
- Vite (via `@electron-forge/plugin-vite`)
- TypeScript (main + preload)
- Simple IPC example

## Quickstart

```bash
npm i
npm run start     # dev
npm run make      # build installers
```

## Publish to GitHub Releases (optional)
- Uncomment `publisher-github` in `forge.config.js`
- Set `GH_TOKEN` in your environment
- Run `npm run publish`
