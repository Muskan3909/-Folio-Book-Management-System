import styles from './Header.module.css'

export default function Header({ bookCount, onAddClick }) {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <h1 className={styles.logo}>
          Folio <span>/</span> Book Manager
        </h1>
        <span className={styles.count}>
          {bookCount} {bookCount === 1 ? 'book' : 'books'}
        </span>
      </div>
      <button className={styles.addBtn} onClick={onAddClick}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        Add Book
      </button>
    </header>
  )
}
