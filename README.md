# 📚 Folio — Book Management System

A clean, production-quality Book Management System built with **React + Vite**.
Supports full CRUD, search, genre filtering, sorting, and integrates with any REST API
(MockAPI out of the box, with a localStorage fallback for zero-config local dev).

---

## Features

- **View** — responsive card grid with title, author, genre, year, ISBN, rating, and description
- **Add** — modal form with client-side validation
- **Edit** — pre-filled modal, same validation
- **Delete** — confirmation dialog before removal
- **Search** — real-time filter by title or author
- **Genre filter** — dropdown covering 10 genres
- **Sort** — by title, author, newest, or oldest
- **Loading skeletons** — animated placeholder cards while fetching
- **Toast notifications** — success / info / error feedback
- **Error handling** — API errors surface with a retry button
- **localStorage fallback** — works without any backend; swap in your API URL to go live

---

## Tech Stack

| Layer      | Choice                     |
|------------|----------------------------|
| Framework  | React 18 (Vite)            |
| Styling    | CSS Modules                |
| API        | MockAPI (REST) / localStorage fallback |
| Fonts      | Playfair Display + Source Serif 4 (Google Fonts) |
| Deployment | Vercel / Netlify           |

---

## Local Setup

### Prerequisites

- Node.js ≥ 18
- npm ≥ 9

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/folio-books.git
cd folio-books
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Open `.env` and set `VITE_API_BASE_URL`:

```
VITE_API_BASE_URL=https://<your-id>.mockapi.io/api/v1
```

> **Leave it blank** to run entirely in localStorage mode — perfect for quick demos.

### 4. Start the dev server

```bash
npm run dev
```

Visit `http://localhost:5173`.

---

## Setting Up MockAPI

1. Go to [mockapi.io](https://mockapi.io) and create a free account.
2. Create a new **Project** (give it any name).
3. Add a **Resource** named `books` with these fields:

   | Field       | Type   |
   |-------------|--------|
   | title       | String |
   | author      | String |
   | genre       | String |
   | year        | Number |
   | isbn        | String |
   | rating      | Number |
   | description | String |

4. MockAPI auto-generates CRUD endpoints. Copy the base URL (e.g. `https://65ab1234.mockapi.io/api/v1`) and paste it into your `.env` file.

---

## Deployment

### Vercel (recommended)

1. Push the repo to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Add the environment variable `VITE_API_BASE_URL` in the Vercel dashboard.
4. Click **Deploy** — done.

### Netlify

1. Push the repo to GitHub.
2. Import it at [app.netlify.com](https://app.netlify.com).
3. Set **Build command** → `npm run build`, **Publish directory** → `dist`.
4. Add `VITE_API_BASE_URL` under **Site settings → Environment variables**.
5. Click **Deploy site**.

---

## Project Structure

```
folio-books/
├── public/
├── src/
│   ├── components/
│   │   ├── BookCard.jsx          # Individual book card
│   │   ├── BookCard.module.css
│   │   ├── BookGrid.jsx          # Grid + loading skeletons + empty state
│   │   ├── BookGrid.module.css
│   │   ├── BookForm.jsx          # Add / Edit modal with validation
│   │   ├── BookForm.module.css
│   │   ├── ConfirmDialog.jsx     # Delete confirmation dialog
│   │   ├── ConfirmDialog.module.css
│   │   ├── Header.jsx            # Top navigation bar
│   │   ├── Header.module.css
│   │   ├── SearchFilter.jsx      # Search input + genre + sort dropdowns
│   │   ├── SearchFilter.module.css
│   │   ├── Toast.jsx             # Notification toasts
│   │   └── Toast.module.css
│   ├── hooks/
│   │   ├── useBooks.js           # All book state + CRUD logic
│   │   └── useToast.js           # Toast state manager
│   ├── services/
│   │   └── api.js                # API layer (remote or localStorage)
│   ├── utils/
│   │   └── helpers.js            # Constants and pure helpers
│   ├── App.jsx                   # Root component
│   ├── App.module.css
│   ├── index.css                 # Global reset + CSS variables
│   └── main.jsx                  # React entry point
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

---

## Scripts

| Command         | Description                  |
|-----------------|------------------------------|
| `npm run dev`   | Start local dev server       |
| `npm run build` | Production build → `dist/`   |
| `npm run preview` | Preview the production build |

---

## License

MIT
