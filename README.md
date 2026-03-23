# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Deploy on Render

This project is ready to deploy on Render with the provided `render.yaml`.

1. Push the repo to GitHub (or GitLab).
2. In Render, click New +, then choose "Blueprint" and select your repo.
3. Render will create two services. Names:
`tax-calculator-api` (json-server on a free web service)
`tax-calculator-web` (static Vite site)
4. After the first deploy, confirm the API URL.
If you rename the API service, update `VITE_API_BASE_URL` in the web
service env vars to match `https://<your-api-service>.onrender.com`.

Local dev still uses the mock API:
`npm run mock-api`
`npm run dev`
