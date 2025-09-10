# MF Setup

This project is a Micro Frontend (MFE) setup built with React 19, Vite 7, and Module Federation using the @originjs/vite-plugin-federation plugin. It demonstrates a host application consuming remote modules from separate applications, with a shared UI kit for components.

## Project Structure

The monorepo contains the following packages:

- **host-app**: The main host application that integrates and consumes remote modules. It uses Tailwind CSS for styling.
- **onboarding-user-info**: A remote application for handling user information onboarding. Runs on port 5001.
- **onboarding-preferences**: A remote application for user preferences onboarding. Runs on port 5002.
- **shared-ui-kit**: A shared library providing reusable UI components (e.g., Button from shadcn/ui-inspired setup). Includes Tailwind CSS and utilities. Runs on port 5003.

Each package is a standalone Vite + React application configured for module federation.

## Prerequisites

- Node.js (recommended: latest LTS)
- pnpm (v10.15.1 or higher): Install with `npm install -g pnpm`

## Installation

Since this is a pnpm monorepo (install dependencies per package for now; consider adding `workspaces` to root `package.json` for unified installs):

1. Navigate to each package and install dependencies:

   ```
   cd host-app && pnpm install
   cd ../onboarding-user-info && pnpm install
   cd ../onboarding-preferences && pnpm install
   cd ../shared-ui-kit && pnpm install
   ```

## Development

Run the development servers in separate terminals for each package to enable hot module replacement and module federation:

1. Host app:
   ```
   cd host-app
   pnpm dev
   ```
   Opens at http://localhost:5173 (default Vite port).

2. User Info remote:
   ```
   cd onboarding-user-info
   pnpm dev
   ```
   Runs on http://localhost:5001.

3. Preferences remote:
   ```
   cd onboarding-preferences
   pnpm dev
   ```
   Runs on http://localhost:5002.

4. Shared UI Kit:
   ```
   cd shared-ui-kit
   pnpm dev
   ```
   Runs on http://localhost:5003.

The host app should dynamically load the remote modules from the running dev servers. Ensure all remotes are running before accessing the host.

## Building

To build each package for production:

```
cd <package-name>
pnpm build
```

This generates dist/ folders. For deployment, serve the host's build and ensure remotes are built and hosted separately (or use a shared build process).

## Linting

Run ESLint in each package:
```
cd <package-name>
pnpm lint
```

## Configuration Notes

- **Module Federation**: Configured in each `vite.config.js` (or `.ts` for shared-ui-kit). Host exposes/consumes remotes; remotes expose their App components.
- **Styling**: Tailwind CSS is used in host-app and shared-ui-kit. Ensure Tailwind config is aligned if sharing styles.
- **TypeScript**: Used in shared-ui-kit; other apps are JS but can be migrated.
- **shadcn/ui**: shared-ui-kit appears set up for shadcn/ui components (e.g., button.tsx).

## Troubleshooting

- **Port conflicts**: Use `--strictPort` flag (already in scripts for remotes).
- **Federation errors**: Ensure all dev servers are running and URLs in vite.config match (e.g., http://localhost:5001/assets/remoteEntry.js).
- **Shared dependencies**: React and ReactDOM are hoisted in federation config to avoid duplicates.

## Next Steps

- Add `workspaces` to root `package.json` for pnpm monorepo management:
  ```
  "workspaces": ["host-app", "onboarding-*", "shared-ui-kit"]
  ```
- Run `pnpm install` at root after adding.
- Integrate shared-ui-kit into other apps via federation or as a dependency.
- Add tests (e.g., Vitest or Jest).

For more details, refer to individual package READMEs or Vite/Module Federation docs.