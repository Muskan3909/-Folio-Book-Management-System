import BookCard from './BookCard'
import styles from './BookGrid.module.css'

function LoadingGrid() {
  return (
    <div className={styles.grid} aria-busy="true" aria-label="Loading books">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className={styles.skeleton}>
          <div className={styles.skeletonSpine} />
          <div className={styles.skeletonBody}>
            <div className={`${styles.skeletonLine} ${styles.short}`} />
            <div className={`${styles.skeletonLine} ${styles.long}`} />
            <div className={`${styles.skeletonLine} ${styles.medium}`} />
          </div>
        </div>
      ))}
    </div>
  )
}

function EmptyState({ hasFilters }) {
  return (
    <div className={styles.empty}>
      <div className={styles.emptyIcon} aria-hidden="true">📚</div>
      <h2 className={styles.emptyTitle}>
        {hasFilters ? 'No books match your search' : 'Your library is empty'}
      </h2>
      <p className={styles.emptyText}>
        {hasFilters
          ? 'Try adjusting your search or filters.'
          : 'Click "Add Book" to add your first book.'}
      </p>
    </div>
  )
}

export default function BookGrid({ books, loading, search, genreFilter, onEdit, onDelete }) {
  if (loading) return <LoadingGrid />

  if (books.length === 0) {
    return <EmptyState hasFilters={!!(search || genreFilter)} />
  }

  return (
    <div className={styles.grid}>
      {books.map((book) => (
        <BookCard key={book.id} book={book} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  )
}
