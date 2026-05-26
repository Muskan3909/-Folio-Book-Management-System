/**
 * api.js — All API calls in one place.
 *
 * Set VITE_API_BASE_URL in your .env file to your MockAPI endpoint.
 * Example: https://mockapi.io/projects/<id>/api/v1
 *
 * If no URL is set, the service falls back to localStorage so the app
 * still works offline / during development without any backend.
 */

const BASE_URL = import.meta.env.VITE_API_BASE_URL

// ─── LocalStorage fallback ────────────────────────────────────────────────────

const SAMPLE_BOOKS = [
  {
    id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    genre: 'Fiction',
    year: 1925,
    rating: 4,
    isbn: '978-0-7432-7356-5',
    description:
      'A story of the fabulously wealthy Jay Gatsby and his love for Daisy Buchanan.',
  },
  {
    id: '2',
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    genre: 'Fiction',
    year: 1960,
    rating: 5,
    isbn: '978-0-06-112008-4',
    description: 'A classic about racial injustice and moral growth in the American South.',
  },
  {
    id: '3',
    title: '1984',
    author: 'George Orwell',
    genre: 'Science Fiction',
    year: 1949,
    rating: 5,
    isbn: '978-0-452-28423-4',
    description:
      'A dystopian social science fiction novel and cautionary tale about totalitarianism.',
  },
  {
    id: '4',
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    genre: 'Non-Fiction',
    year: 2011,
    rating: 5,
    isbn: '978-0-06-231609-7',
    description: 'A brief history of humankind from the Stone Age through the 21st century.',
  },
  {
    id: '5',
    title: 'Dune',
    author: 'Frank Herbert',
    genre: 'Science Fiction',
    year: 1965,
    rating: 5,
    isbn: '978-0-441-17271-9',
    description: 'An epic science fiction saga set in the distant future on a desert planet.',
  },
  {
    id: '6',
    title: 'The Name of the Wind',
    author: 'Patrick Rothfuss',
    genre: 'Fantasy',
    year: 2007,
    rating: 4,
    isbn: '978-0-7564-0407-9',
    description:
      'The tale of Kvothe—magician, musician, and archivist—told through his own memoir.',
  },
  {
    id: '7',
    title: 'Gone Girl',
    author: 'Gillian Flynn',
    genre: 'Thriller',
    year: 2012,
    rating: 4,
    isbn: '978-0-307-58836-4',
    description:
      'A psychological thriller about a marriage gone terribly wrong on a wedding anniversary.',
  },
  {
    id: '8',
    title: 'Educated',
    author: 'Tara Westover',
    genre: 'Biography',
    year: 2018,
    rating: 5,
    isbn: '978-0-399-59050-4',
    description:
      'A memoir about a young girl who, kept out of school, leaves her survivalist family.',
  },
]

const LS_KEY = 'folio_books'

function getLocalBooks() {
  try {
    const stored = localStorage.getItem(LS_KEY)
    return stored ? JSON.parse(stored) : SAMPLE_BOOKS
  } catch {
    return SAMPLE_BOOKS
  }
}

function setLocalBooks(books) {
  localStorage.setItem(LS_KEY, JSON.stringify(books))
}

function genId() {
  return String(Date.now())
}

// ─── Local CRUD (no backend) ──────────────────────────────────────────────────

const local = {
  getAll: () => Promise.resolve(getLocalBooks()),
  create: (data) => {
    const books = getLocalBooks()
    const book = { ...data, id: genId() }
    setLocalBooks([book, ...books])
    return Promise.resolve(book)
  },
  update: (id, data) => {
    const books = getLocalBooks()
    const idx = books.findIndex((b) => b.id === id)
    if (idx === -1) return Promise.reject(new Error('Book not found'))
    books[idx] = { ...books[idx], ...data, id }
    setLocalBooks(books)
    return Promise.resolve(books[idx])
  },
  delete: (id) => {
    const books = getLocalBooks().filter((b) => b.id !== id)
    setLocalBooks(books)
    return Promise.resolve({ id })
  },
}

// ─── Remote CRUD (MockAPI / any REST backend) ─────────────────────────────────

async function request(path, options = {}) {
  const url = `${BASE_URL}${path}`
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })
  if (!res.ok) {
    const msg = await res.text().catch(() => res.statusText)
    throw new Error(`API error ${res.status}: ${msg}`)
  }
  // DELETE on some backends returns empty body
  if (res.status === 204 || options.method === 'DELETE') return {}
  return res.json()
}

const remote = {
  getAll: () => request('/books'),
  create: (data) => request('/books', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => request(`/books/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/books/${id}`, { method: 'DELETE' }),
}

// ─── Exported API ─────────────────────────────────────────────────────────────

/** Use the real backend when VITE_API_BASE_URL is set, otherwise fall back to localStorage. */
export const api = BASE_URL ? remote : local

export const isUsingMockAPI = !BASE_URL
