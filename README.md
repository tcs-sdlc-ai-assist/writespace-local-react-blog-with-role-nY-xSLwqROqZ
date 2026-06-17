# ✍️ WriteSpace – Local React Blog with Role-Based Access

A fully local, role-based blog platform built with React. No backend — all data is stored in the browser's `localStorage`. Features user registration, login, blog CRUD, an admin dashboard, and user management.

---

## Tech Stack

| Layer       | Technology                        |
| ----------- | --------------------------------- |
| Build Tool  | [Vite](https://vitejs.dev/) 5.x   |
| UI Library  | React 18 (JavaScript / JSX)       |
| Routing     | React Router v6                   |
| Styling     | Tailwind CSS 3.x                  |
| Persistence | Browser `localStorage`            |
| Deployment  | Vercel (static site)              |

---

## Project Structure

```
writespace/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json
├── README.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    │   ├── Avatar.jsx
    │   ├── BlogCard.jsx
    │   ├── Navbar.jsx
    │   └── ProtectedRoute.jsx
    ├── pages/
    │   ├── LandingPage.jsx
    │   ├── LoginPage.jsx
    │   ├── RegisterPage.jsx
    │   ├── WriteBlog.jsx
    │   └── ReadBlog.jsx
    └── utils/
        ├── storage.js
        └── auth.js
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) ≥ 18
- npm ≥ 9

### Install & Run

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

The app opens at **http://localhost:5173**.

---

## Build

```bash
npm run build
```

Production output is written to the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

---

## Deployment

The project is configured for **Vercel** as a static site.

A `vercel.json` is included to handle SPA client-side routing rewrites:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

Push the repository to a Git provider and import it into Vercel — no additional configuration is needed.

---

## Default Admin Account

| Field    | Value   |
| -------- | ------- |
| Username | `admin` |
| Password | `admin` |

The admin account is hard-coded and does not reside in `localStorage`. It has full access to the admin dashboard and user management features.

---

## Features

- **Public Landing Page** — Browse published blog posts without logging in.
- **User Registration & Login** — Self-service sign-up with instant session creation.
- **Role-Based Access Control** — `admin` and `user` roles with route guards.
- **Blog CRUD** — Create, read, edit, and delete blog posts with ownership enforcement.
- **Admin Dashboard** — Manage all users and posts from a dedicated admin view.
- **User Management** — Admins can create and delete user accounts (cannot delete the hard-coded admin).
- **Avatar System** — Role-distinct avatars displayed across the UI.
- **Fully Client-Side** — Zero backend dependencies; all data persisted in `localStorage`.

---

## localStorage Schema

### Keys

| Key                  | Type            | Description          |
| -------------------- | --------------- | -------------------- |
| `writespace_users`   | `Array<User>`   | Registered users     |
| `writespace_posts`   | `Array<Post>`   | Blog posts           |
| `writespace_session` | `Session`       | Current logged-in user |

### User Object

```json
{
  "id": "string (UUID)",
  "displayName": "string",
  "username": "string",
  "password": "string (plain text)",
  "role": "admin | user",
  "createdAt": "string (ISO date)"
}
```

### Post Object

```json
{
  "id": "string (UUID)",
  "title": "string",
  "content": "string",
  "createdAt": "string (ISO date)",
  "authorId": "string",
  "authorName": "string"
}
```

### Session Object

```json
{
  "userId": "string",
  "username": "string",
  "displayName": "string",
  "role": "admin | user"
}
```

---

## License

This project is **private and proprietary**. All rights reserved.
