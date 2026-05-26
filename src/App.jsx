import { useState } from 'react'
import { useBooks } from './hooks/useBooks'
import { useToast } from './hooks/useToast'

import Header from './components/Header'
import SearchFilter from './components/SearchFilter'
import BookGrid from './components/BookGrid'
import BookForm from './components/BookForm'
import ConfirmDialog from './components/ConfirmDialog'
import ToastContainer from './components/Toast'

import { isUsingMockAPI } from './services/api'
import styles from './App.module.css'

export default function App() {
  const {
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
    reload,
  } = useBooks()

  const { toasts, showToast, removeToast } = useToast()

  // Modal state
  const [formBook, setFormBook] = useState(null)   // null = closed, {} = new, book = edit
  const [saving, setSaving] = useState(false)

  // Confirm-delete state
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)

  // ── Handlers ──────────────────────────────────────────────────────
  function openAdd()       { setFormBook({}) }
  function openEdit(book)  { setFormBook(book) }
  function closeForm()     { setFormBook(null) }

  async function handleSave(payload) {
    setSaving(true)
    try {
      if (formBook?.id) {
        await updateBook(formBook.id, payload)
        showToast('Book updated!', 'success')
      } else {
        await addBook(payload)
        showToast('Book added to your library!', 'success')
      }
      closeForm()
    } catch (err) {
      showToast(err.message || 'Something went wrong.', 'error')
    } finally {
      setSaving(false)
    }
  }

  function askDelete(book)  { setDeleteTarget(book) }
  function cancelDelete()   { setDeleteTarget(null) }

  async function handleDelete() {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      await deleteBook(deleteTarget.id)
      showToast('Book removed.', 'info')
      setDeleteTarget(null)
    } catch (err) {
      showToast(err.message || 'Failed to delete.', 'error')
    } finally {
      setDeleting(false)
    }
  }

  // ── Render ────────────────────────────────────────────────────────
  return (
    <div className={styles.app}>
      <Header bookCount={books.length} onAddClick={openAdd} />

      {isUsingMockAPI && (
        <div className={styles.banner}>
          Running with local storage — set <code>VITE_API_BASE_URL</code> in <code>.env</code> to connect a real API.
        </div>
      )}

      <SearchFilter
        search={search}
        onSearchChange={setSearch}
        genreFilter={genreFilter}
        onGenreChange={setGenreFilter}
        sortBy={sortBy}
        onSortChange={setSortBy}
        resultCount={filtered.length}
        totalCount={books.length}
      />

      <main className={styles.main}>
        {error ? (
          <div className={styles.errorState}>
            <p className={styles.errorMsg}>{error}</p>
            <button className={styles.retryBtn} onClick={reload}>Try Again</button>
          </div>
        ) : (
          <BookGrid
            books={filtered}
            loading={loading}
            search={search}
            genreFilter={genreFilter}
            onEdit={openEdit}
            onDelete={askDelete}
          />
        )}
      </main>

      {/* Add / Edit modal */}
      {formBook !== null && (
        <BookForm
          book={formBook?.id ? formBook : null}
          onSave={handleSave}
          onClose={closeForm}
          saving={saving}
        />
      )}

      {/* Delete confirmation */}
      {deleteTarget && (
        <ConfirmDialog
          book={deleteTarget}
          onConfirm={handleDelete}
          onCancel={cancelDelete}
          deleting={deleting}
        />
      )}

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  )
}
