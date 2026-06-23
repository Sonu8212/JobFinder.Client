# JobFinder Client

A React + TypeScript frontend for the [JobFinder API](https://github.com/Sonu8212/Job-Finder). Features JWT authentication, job search with credit tracking, and a user profile view.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** — dev server and bundler
- **Tailwind CSS v4** — utility-first styling
- **React Router v7** — client-side routing
- **Axios** — HTTP client with JWT interceptors

## Pages

| Route | Page | Auth |
|-------|------|------|
| `/login` | Sign in with email & password | Public |
| `/register` | Create account (Job Seeker or Employer) | Public |
| `/jobs` | Search jobs by keyword and location | Required |
| `/profile` | View profile, roles, and search credits | Required |

## Features

- **JWT auth** with automatic silent token refresh via Axios interceptor
- **Search credits** displayed in navbar and profile, updated live after each search
- **Expandable job cards** with Apply button linking to the original posting
- **Protected routes** — unauthenticated users are redirected to `/login`
- Auth state persisted to `localStorage` across page reloads

## Getting Started

### Prerequisites

- Node.js 18+
- [JobFinder API](https://github.com/Sonu8212/Job-Finder) running on `http://localhost:5150`

### Install & Run

```bash
npm install
npm run dev
```

App runs at **http://localhost:5173**

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── api/
│   ├── client.ts        # Axios instance with auth + refresh interceptors
│   ├── auth.ts          # Register, login, logout, /me calls
│   └── jobs.ts          # Job search call
├── context/
│   └── AuthContext.tsx  # Global auth state (user, tokens, credits)
├── components/
│   ├── Navbar.tsx       # Top nav with credit badge
│   └── PrivateRoute.tsx # Route guard for authenticated pages
├── pages/
│   ├── LoginPage.tsx
│   ├── RegisterPage.tsx
│   ├── JobSearchPage.tsx
│   └── ProfilePage.tsx
└── App.tsx              # Router setup
```

## Environment

The API base URL is set to `http://localhost:5150/api` in `src/api/client.ts`. Change it to match your API host before deploying.

## Related

- **Backend API:** [Sonu8212/Job-Finder](https://github.com/Sonu8212/Job-Finder)
