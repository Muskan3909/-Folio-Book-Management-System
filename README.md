# 📚 Folio — Book Management System

A clean, production-quality Book Management System built with **React + Vite**.
Supports full CRUD, real-time search, genre filtering, sorting, and integrates with MockAPI.

🔗 **Live Demo:** [https://foliobookmanagmnt.netlify.app](https://foliobookmanagmnt.netlify.app)  
📦 **GitHub:** [https://github.com/Muskan3909/-Folio-Book-Management-System](https://github.com/Muskan3909/-Folio-Book-Management-System)

---

## Features

- **View** — responsive card grid with title, author, genre, year, ISBN, rating & description
- **Add** — modal form with client-side validation
- **Edit** — pre-filled modal with instant save
- **Delete** — confirmation dialog before permanent removal
- **Search** — real-time filter by title or author
- **Genre filter** — dropdown covering 10 genres
- **Sort** — by title, author, newest, or oldest
- **Loading skeletons** — animated placeholder cards while fetching
- **Toast notifications** — success / info / error feedback
- **Error handling** — API errors surface with a retry button
- **localStorage fallback** — works without a backend; set `VITE_API_BASE_URL` to go live

---

## Tech Stack

| Layer      | Choice                          |
|------------|---------------------------------|
| Framework  | React 18 (Vite)                 |
| Styling    | CSS Modules                     |
| API        | MockAPI (REST)                  |
| Fonts      | Playfair Display + Source Serif 4 |
| Deployment | Netlify                         |

---

## Local Setup

### Prerequisites

- Node.js ≥ 18
- npm ≥ 9

### 1. Clone the repository

```bash
git clone https://github.com/Muskan3909/-Folio-Book-Management-System.git
cd -Folio-Book-Management-System
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Open `.env` and set your MockAPI URL:

```
VITE_API_BASE_URL=https://6a1526f991ff9a63de078ab2.mockapi.io
```

> **Leave it blank** to run in localStorage mode — great for quick demos without any backend.

### 4. Start the dev server

```bash
npm run dev
```

Visit `http://localhost:5173`

---

## API Integration

This project uses [MockAPI](https://mockapi.io) as the backend.

**Base URL:** `https://6a1526f991ff9a63de078ab2.mockapi.io`

| Method | Endpoint      | Description       |
|--------|---------------|-------------------|
| GET    | `/books`      | Fetch all books   |
| POST   | `/books`      | Create a new book |
| PUT    | `/books/:id`  | Update a book     |
| DELETE | `/books/:id`  | Delete a book     |

**Book schema:**

```json
{
  "id": "1",
  "title": "The Great Gatsby",
  "author": "F. Scott Fitzgerald",
  "genre": "Fiction",
  "year": 1925,
  "isbn": "978-0-7432-7356-5",
  "rating": 4,
  "description": "A story of the fabulously wealthy Jay Gatsby..."
}
```

---

## Project Structure

```
src/
├── components/
│   ├── BookCard.jsx          # Individual book card with genre spine
│   ├── BookGrid.jsx          # Grid + skeleton loaders + empty state
│   ├── BookForm.jsx          # Add / Edit modal with validation
│   ├── ConfirmDialog.jsx     # Delete confirmation dialog
│   ├── Header.jsx            # Top navigation bar
│   ├── SearchFilter.jsx      # Search + genre filter + sort
│   └── Toast.jsx             # Notification toasts
├── hooks/
│   ├── useBooks.js           # All book state + CRUD logic
│   └── useToast.js           # Toast state manager
├── services/
│   └── api.js                # API layer (MockAPI or localStorage)
├── utils/
│   └── helpers.js            # Constants and utility functions
├── App.jsx                   # Root component
├── index.css                 # Global reset + CSS variables
└── main.jsx                  # React entry point
```

---

## Deployment (Netlify)

1. Push the repo to GitHub
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project**
3. Select the GitHub repo
4. Set build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Add environment variable: `VITE_API_BASE_URL` = your MockAPI base URL
6. Click **Deploy site**

---

## Scripts

| Command           | Description                    |
|-------------------|--------------------------------|
| `npm run dev`     | Start local dev server         |
| `npm run build`   | Production build → `dist/`     |
| `npm run preview` | Preview the production build   |

---