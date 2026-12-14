# Copilot instructions

## Project overview

This is a Vite-based React 18 teaching app, "ふしぎ菓子店", using JavaScript/JSX and Material UI. Firebase provides Authentication and Firestore; React Router 7 provides the page routes.

The active application is in `src/`. `answer/` contains the step-by-step completed solutions used by the exercise:

- `answer/1_router/` - route and page split
- `answer/2_mypage/` - logged-in user and filtered review queries
- `answer/3_avatar/` - profile names and avatar data

Do not treat `answer/` as source code to import. When a requested change corresponds to an exercise step, use it as the reference for where files should be added or which `src/` files should be replaced.

## Setup and commands

Use npm; the repository includes `package-lock.json`.

```bash
npm install
npm start
npm run build
npm run preview
npm test
```

- `npm start` runs Vite on port 3000 with `BROWSER=none`.
- `npm run build` creates the production bundle in `dist/`.
- `npm test` starts Vitest in watch mode.
- Run one test file once with `npm test -- --run src/path/to/file.test.jsx`.
- Run tests by name once with `npm test -- --run -t "test name"`.

Vitest is configured in `vite.config.js` with the jsdom environment and globals enabled. Tests may live as `*.test.*` or `*.spec.*` under `src/`; `src/setupTests.js` loads `@testing-library/jest-dom`.

There is currently no lint script. Do not add or assume lint commands that are not in `package.json`.

Firebase configuration is read from `import.meta.env` in `src/firebase.js`. Provide these `VITE_FIREBASE_*` values in `.env.local` for local development:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

Do not commit `.env.local` or expose its values. Google sign-in requires the Codespace domain to be added to Firebase Authentication's authorized domains.

## Architecture

- `src/index.jsx` mounts `App` in `StrictMode`.
- `src/App.jsx` owns the BrowserRouter and top-level route map.
- `src/pages/` contains route-level pages; `src/components/` contains reusable UI.
- `src/firebase.js` initializes the Firebase app once and exports shared `db` and `auth` instances.
- Firestore data is accessed directly from React components. Real-time reads use `onSnapshot`; writes use `setDoc`, `addDoc`, `deleteDoc`, or `increment` and are generally kept close to the component that initiates the operation.
- `public/img/` contains product images and `src/data/products.json` is reference/local data; the current product list component reads products from the Firestore `products` collection.

Top-level routes:

- `/` renders the home content
- `/mypage` renders the logged-in user's page
- `/users/:uid` renders a specific user's page

## Repository conventions

- Use React function components and hooks. Unsubscribe from Firestore and Firebase auth listeners in the effect cleanup function.
- Use `react-router` imports for routing; React Router v7 is required. Use MUI `component={Link}` plus `to` for internal navigation instead of `<a>` links.
- Use MUI components and the `sx` prop for layout and styling. Existing feature styling is also in `src/App.css` and `src/index.css`.
- Auth state is represented by `onAuthStateChanged`: `null` means logged out and a Firebase user object means logged in. The step 2 reference adds `src/useUser.js` to share this state and use `undefined` while auth is being resolved.
- Store the Firebase user's `uid` with review documents. Show delete controls only when `review.uid === user.uid`, and enforce the same ownership rule in Firestore rules.
- Real-time review lists should use `collection(db, 'reviews')`, `orderBy`, and optional `where('uid', '==', uid)` queries. Combined `where`/`orderBy` queries may require a composite Firestore index.
- Convert displayed Firestore timestamps with `.toDate().toLocaleString('ja-JP')`; map snapshot documents as `{ id: d.id, ...d.data({ serverTimestamps: 'estimate' }) }`.
- Keep user-facing errors in Japanese and retain the Firebase `error.code` in the message or console output, matching existing components.
- Profile documents use document ID `users/{uid}`. Avatar images are 256x256 JPEG data URLs stored in Firestore, with the body length capped near 200,000 characters.
- Deploy routing for Vercel belongs in `vercel.json` at the repository root and rewrites dynamic routes to `/index.html`. The repository also carries a copy under `src/vercel.json`; use the root copy for deployment.
