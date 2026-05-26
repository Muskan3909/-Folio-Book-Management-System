import { spineColor, truncate } from '../utils/helpers'
import styles from './BookCard.module.css'

function Stars({ rating }) {
  if (!rating) return null
  return (
    <div className={styles.stars} aria-label={`Rating: ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= rating ? styles.starFilled : styles.starEmpty}>
          ★
        </span>
      ))}
    </div>
  )
}

export default function BookCard({ book, onEdit, onDelete }) {
  const color = spineColor(book.genre)

  return (
    <article className={styles.card}>
      {/* Coloured spine strip */}
      <div className={styles.spine} style={{ background: color }} aria-hidden="true" />

      <div className={styles.body}>
        <p className={styles.genre}>{book.genre || 'Uncategorised'}</p>
        <h2 className={styles.title}>{book.title}</h2>
        <p className={styles.author}>{book.author}</p>

        <Stars rating={book.rating} />

        <div className={styles.tags}>
          {book.year && <span className={styles.tag}>{book.year}</span>}
          {book.isbn && <span className={`${styles.tag} ${styles.tagMuted}`}>{book.isbn}</span>}
        </div>

        {book.description && (
          <p className={styles.desc}>{truncate(book.description, 90)}</p>
        )}
      </div>

      <div className={styles.actions}>
        <button
          className={`${styles.actionBtn} ${styles.editBtn}`}
          onClick={() => onEdit(book)}
          aria-label={`Edit ${book.title}`}
        >
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M11.5 2.5l2 2L5 13H3v-2L11.5 2.5z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Edit
        </button>
        <button
          className={`${styles.actionBtn} ${styles.deleteBtn}`}
          onClick={() => onDelete(book)}
          aria-label={`Delete ${book.title}`}
        >
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M2 4h12M5 4V2h6v2M6 7v5M10 7v5M3 4l1 9h8l1-9"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Delete
        </button>
      </div>
    </article>
  )
}
