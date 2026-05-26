import styles from './ConfirmDialog.module.css'

export default function ConfirmDialog({ book, onConfirm, onCancel, deleting }) {
  if (!book) return null

  return (
    <div
      className={styles.overlay}
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="confirm-title"
      aria-describedby="confirm-desc"
    >
      <div className={styles.box}>
        <div className={styles.iconWrap} aria-hidden="true">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 9v4M12 17h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h2 id="confirm-title" className={styles.title}>Remove this book?</h2>
        <p id="confirm-desc" className={styles.desc}>
          <strong>"{book.title}"</strong> will be permanently removed from your library. This
          action cannot be undone.
        </p>
        <div className={styles.actions}>
          <button className={styles.cancelBtn} onClick={onCancel} disabled={deleting}>
            Keep Book
          </button>
          <button className={styles.deleteBtn} onClick={onConfirm} disabled={deleting}>
            {deleting ? 'Removing…' : 'Yes, Remove'}
          </button>
        </div>
      </div>
    </div>
  )
}
