export const GENRES = [
  'Fiction',
  'Non-Fiction',
  'Science Fiction',
  'Fantasy',
  'Mystery',
  'Biography',
  'History',
  'Self-Help',
  'Thriller',
  'Romance',
]

export const SORT_OPTIONS = [
  { value: 'title', label: 'Title (A–Z)' },
  { value: 'author', label: 'Author (A–Z)' },
  { value: 'year_desc', label: 'Newest First' },
  { value: 'year_asc', label: 'Oldest First' },
]

/** Map each genre to a spine accent colour */
export const GENRE_COLORS = {
  Fiction: '#1B3A2D',
  'Non-Fiction': '#185FA5',
  'Science Fiction': '#533AB7',
  Fantasy: '#993556',
  Mystery: '#3B6D11',
  Biography: '#854F0B',
  History: '#5F5E5A',
  'Self-Help': '#0F6E56',
  Thriller: '#A32D2D',
  Romance: '#993C1D',
}

export function spineColor(genre) {
  return GENRE_COLORS[genre] || '#888780'
}

/** Truncate a string and append an ellipsis */
export function truncate(str, max = 90) {
  if (!str) return ''
  return str.length > max ? str.slice(0, max) + '…' : str
}

/** Current year for form validation */
export const CURRENT_YEAR = new Date().getFullYear()
