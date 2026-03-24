# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Unified Server

The project now runs through a single Node server for both frontend and backend.

Local development:
`npm install`
`npm run dev`

Production:
`npm run build`
`npm run start`

In development, the Node server mounts Vite internally so the React app and the API both run on the same port with HMR.
In production, the same server serves the built frontend from `dist` and the API from `/api/products`.

## Backend Structure

The backend now uses a standard Express layout under `backend/src/`:

`backend/src/config`
`backend/src/controllers`
`backend/src/models`
`backend/src/routes`
`backend/src/services`

Code separation is organized as:
Controllers handle requests and responses.
Services contain business logic.
Models handle database interaction through Mongoose.

## MongoDB Local Setup

The backend now uses MongoDB through Mongoose.

Backend environment file:
[backend/.env.example](c:/Users/HP/OneDrive/Desktop/nura/projects/tax-calculator/backend/.env.example)

Frontend environment file:
[.env.example](c:/Users/HP/OneDrive/Desktop/nura/projects/tax-calculator/.env.example)

Default backend values:
`PORT=5000`
`MONGO_URI=mongodb://127.0.0.1:27017`
`MONGO_DB_NAME=tax_calculator`

Default frontend value:
`VITE_API_URL=http://localhost:5000/api`

Main connection file:
[db.js](c:/Users/HP/OneDrive/Desktop/nura/projects/tax-calculator/backend/src/config/db.js)

When the server starts, it connects with Mongoose and seeds the `products` collection from [backend/db.json](c:/Users/HP/OneDrive/Desktop/nura/projects/tax-calculator/backend/db.json) if the collection is empty.

Run locally:
1. Start MongoDB on your machine.
2. Run `npm install`.
3. Run `npm run dev`.

To insert the sample products manually:
`npm run seed`

CORS is enabled in the backend so the frontend can access the API during development.

## Deploy on Render

This project is ready to deploy on Render with the provided `render.yaml`.

1. Push the repo to GitHub (or GitLab).
2. In Render, click New +, then choose "Blueprint" and select your repo.
3. Render will create one web service that builds the frontend and serves the full app from Node.
