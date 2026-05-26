import { useState, useEffect, useRef } from 'react'
import { GENRES, CURRENT_YEAR } from '../utils/helpers'
import styles from './BookForm.module.css'

const EMPTY = {
  title: '',
  author: '',
  genre: '',
  year: '',
  isbn: '',
  rating: '',
  description: '',
}

export default function BookForm({ book, onSave, onClose, saving }) {
  const isEdit = !!book?.id
  const [fields, setFields] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const firstRef = useRef(null)

  // Populate fields when editing an existing book
  useEffect(() => {
    setFields(
      book
        ? {
            title: book.title || '',
            author: book.author || '',
            genre: book.genre || '',
            year: book.year || '',
            isbn: book.isbn || '',
            rating: book.rating || '',
            description: book.description || '',
          }
        : EMPTY
    )
    setErrors({})
    // Auto-focus the first field
    setTimeout(() => firstRef.current?.focus(), 50)
  }, [book])

  function set(key, value) {
    setFields((prev) => ({ ...prev, [key]: value }))
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }))
  }

  function validate() {
    const e = {}
    if (!fields.title.trim()) e.title = 'Title is required.'
    if (!fields.author.trim()) e.author = 'Author is required.'
    if (fields.year && (isNaN(fields.year) || fields.year < 1 || fields.year > CURRENT_YEAR))
      e.year = `Enter a year between 1 and ${CURRENT_YEAR}.`
    if (fields.rating && (isNaN(fields.rating) || fields.rating < 1 || fields.rating > 5))
      e.rating = 'Rating must be between 1 and 5.'
    return e
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    const payload = {
      title: fields.title.trim(),
      author: fields.author.trim(),
      genre: fields.genre || null,
      year: fields.year ? Number(fields.year) : null,
      isbn: fields.isbn.trim() || null,
      rating: fields.rating ? Number(fields.rating) : null,
      description: fields.description.trim() || null,
    }
    await onSave(payload)
  }

  function handleOverlayClick(e) {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div className={styles.overlay} onClick={handleOverlayClick} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2 id="modal-title" className={styles.title}>
            {isEdit ? 'Edit Book' : 'Add New Book'}
          </h2>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close modal">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M2 2l12 12M14 2L2 14" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <form className={styles.body} onSubmit={handleSubmit} noValidate>
          <Field label="Title" required error={errors.title}>
            <input
              ref={firstRef}
              type="text"
              value={fields.title}
              onChange={(e) => set('title', e.target.value)}
              placeholder="Book title"
              aria-required="true"
              aria-invalid={!!errors.title}
            />
          </Field>

          <Field label="Author" required error={errors.author}>
            <input
              type="text"
              value={fields.author}
              onChange={(e) => set('author', e.target.value)}
              placeholder="Author name"
              aria-required="true"
              aria-invalid={!!errors.author}
            />
          </Field>

          <div className={styles.row}>
            <Field label="Genre">
              <select value={fields.genre} onChange={(e) => set('genre', e.target.value)}>
                <option value="">Select genre</option>
                {GENRES.map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </Field>

            <Field label="Year Published" error={errors.year}>
              <input
                type="number"
                value={fields.year}
                onChange={(e) => set('year', e.target.value)}
                placeholder={`e.g. ${CURRENT_YEAR}`}
                min="1"
                max={CURRENT_YEAR}
                aria-invalid={!!errors.year}
              />
            </Field>
          </div>

          <div className={styles.row}>
            <Field label="ISBN">
              <input
                type="text"
                value={fields.isbn}
                onChange={(e) => set('isbn', e.target.value)}
                placeholder="Optional"
              />
            </Field>

            <Field label="Rating (1–5)" error={errors.rating}>
              <input
                type="number"
                value={fields.rating}
                onChange={(e) => set('rating', e.target.value)}
                placeholder="1–5"
                min="1"
                max="5"
                aria-invalid={!!errors.rating}
              />
            </Field>
          </div>

          <Field label="Description">
            <textarea
              value={fields.description}
              onChange={(e) => set('description', e.target.value)}
              placeholder="Brief description…"
              rows={3}
            />
          </Field>

          <div className={styles.footer}>
            <button type="button" className={styles.cancelBtn} onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className={styles.saveBtn} disabled={saving}>
              {saving ? 'Saving…' : isEdit ? 'Save Changes' : 'Add Book'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

function Field({ label, required, error, children }) {
  return (
    <div className={styles.field}>
      <label className={styles.label}>
        {label}
        {required && <span className={styles.required} aria-hidden="true"> *</span>}
      </label>
      {children}
      {error && <span className={styles.error} role="alert">{error}</span>}
    </div>
  )
}
