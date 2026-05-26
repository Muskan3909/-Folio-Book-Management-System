import { useState, useEffect, useCallback } from 'react'
import { api } from '../services/api'

/**
 * useBooks — centralises all book-related state and API interactions.
 *
 * Returns:
 *   books        — raw list from the API
 *   filtered     — books after search/filter/sort
 *   loading      — true while fetching
 *   error        — string or null
 *   addBook      — (data) => Promise<book>
 *   updateBook   — (id, data) => Promise<book>
 *   deleteBook   — (id) => Promise<void>
 *   search       — current search string
 *   setSearch    — setter
 *   genreFilter  — current genre filter
 *   setGenreFilter
 *   sortBy       — current sort key
 *   setSortBy
 *   reload       — manually re-fetch
 */
export function useBooks() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Filter / sort state
  const [search, setSearch] = useState('')
  const [genreFilter, setGenreFilter] = useState('')
  const [sortBy, setSortBy] = useState('title')

  // ── Fetch ──────────────────────────────────────────────────────────────────
  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await api.getAll()
      setBooks(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(err.message || 'Failed to load books.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  // ── CRUD ───────────────────────────────────────────────────────────────────
  const addBook = useCallback(async (data) => {
    const created = await api.create(data)
    setBooks((prev) => [created, ...prev])
    return created
  }, [])

  const updateBook = useCallback(async (id, data) => {
    const updated = await api.update(id, data)
    setBooks((prev) => prev.map((b) => (b.id === id ? updated : b)))
    return updated
  }, [])

  const deleteBook = useCallback(async (id) => {
    await api.delete(id)
    setBooks((prev) => prev.filter((b) => b.id !== id))
  }, [])

  // ── Derived: filter + sort ─────────────────────────────────────────────────
  const filtered = [...books]
    .filter((b) => {
      const q = search.toLowerCase().trim()
      const matchSearch =
        !q ||
        (b.title || '').toLowerCase().includes(q) ||
        (b.author || '').toLowerCase().includes(q)
      const matchGenre = !genreFilter || b.genre === genreFilter
      return matchSearch && matchGenre
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'author':
          return (a.author || '').localeCompare(b.author || '')
        case 'year_desc':
          return (b.year || 0) - (a.year || 0)
        case 'year_asc':
          return (a.year || 0) - (b.year || 0)
        default: // 'title'
          return (a.title || '').localeCompare(b.title || '')
      }
    })

  return {
    books,
    filtered,
    loading,
    error,
    addBook,
    updateBook,
    deleteBook,
    search,
    setSearch,
    genreFilter,
    setGenreFilter,
    sortBy,
    setSortBy,
    reload: load,
  }
}
