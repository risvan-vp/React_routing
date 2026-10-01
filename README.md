# React Routing — Course Portal Demo

A React practice project exploring page navigation, nested dashboard routes, and a simple registration/login flow.

## What's included
- Home, About, Contact, and Gallery pages.
- Course pages for HTML, Python, Django, and React.
- Nested dashboard pages for profile and settings.
- A client-side route guard that sends visitors to login before opening course pages.
- Bootstrap styling and shared navigation/footer components.

## Stack
React 19, React Router, Bootstrap, and Vite.

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Other commands
```bash
npm run build
npm run preview
npm run lint
```

## How it's organised
Routes and demo authentication state live in `src/App.jsx`. Page components are in `src/Pages/`, with navigation and course components in `src/Components/`.

## Scope
Registration and authentication are held in React state and reset on refresh. This demonstrates UI flow; it does not provide server-side authentication or persistent user accounts. Dashboard routes are currently public.
