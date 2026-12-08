# QuizNest React

Vite + React SPA for QuizNest. It can run either on localStorage mocks or against
the Next.js API at `D:\Practice\Projects\NextJs\QuizNest-Next-API`.

See [`docs/BACKEND-INTEGRATION-PLAN.md`](docs/BACKEND-INTEGRATION-PLAN.md) for the
architecture, data-source switch, endpoint map and verification checklist.

## Quick start

API mode is the default. Start the backend first on port 3100, then:

```powershell
npm install
npm run dev          # http://localhost:3200
```

Mock mode (no backend needed):

```powershell
npm install
npm run dev:mock     # http://localhost:3200
```

A floating MOCK/API badge appears in development; click it to switch modes
(the page reloads).

| Script | Result |
|---|---|
| `npm run dev` | API mode (default) |
| `npm run dev:api` | API mode (explicit) |
| `npm run dev:mock` | mock mode |
| `npm run build` | production build, API mode |
| `npm run build:mock` | production build, mock data |
| `npm run lint` | ESLint |

## Original template notes

This project was bootstrapped with the Vite React + TypeScript template.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
