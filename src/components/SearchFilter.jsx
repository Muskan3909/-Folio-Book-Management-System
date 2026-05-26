import { GENRES, SORT_OPTIONS } from '../utils/helpers'
import styles from './SearchFilter.module.css'

export default function SearchFilter({
  search,
  onSearchChange,
  genreFilter,
  onGenreChange,
  sortBy,
  onSortChange,
  resultCount,
  totalCount,
}) {
  return (
    <div className={styles.toolbar}>
      <div className={styles.searchWrap}>
        <svg
          className={styles.searchIcon}
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="6.5" cy="6.5" r="5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <input
          className={styles.searchInput}
          type="search"
          placeholder="Search by title or author…"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search books"
        />
      </div>

      <select
        className={styles.select}
        value={genreFilter}
        onChange={(e) => onGenreChange(e.target.value)}
        aria-label="Filter by genre"
      >
        <option value="">All Genres</option>
        {GENRES.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>

      <select
        className={styles.select}
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        aria-label="Sort books"
      >
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>

      <span className={styles.count} aria-live="polite">
        {resultCount === totalCount
          ? `${totalCount} ${totalCount === 1 ? 'book' : 'books'}`
          : `${resultCount} of ${totalCount}`}
      </span>
    </div>
  )
}
