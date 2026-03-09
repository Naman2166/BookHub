import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getBooks, deleteBook, searchBooks } from '../api/bookApi'

function BookList() {
  const [books, setBooks] = useState([])
  const [keyword, setKeyword] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getBooks()
      .then(function (res) {
        setBooks(res.data)
        setError(null)
      })
      .catch(function (err) {
        setError('Could not load books. Is the backend running?')
        setBooks([])
      })
      .finally(function () {
        setLoading(false)
      })
  }, [])

  function handleSearch(e) {
    e.preventDefault()
    setLoading(true)
    if (keyword.trim() === '') {
      getBooks()
        .then(function (res) {
          setBooks(res.data)
        })
        .finally(function () {
          setLoading(false)
        })
    } else {
      searchBooks(keyword.trim())
        .then(function (res) {
          setBooks(res.data)
        })
        .finally(function () {
          setLoading(false)
        })
    }
  }

  function handleDelete(id) {
    if (!window.confirm('Delete this book?')) return
    deleteBook(id)
      .then(function () {
        const newBooks = books.filter(function (book) {
          return book.id !== id
        })
        setBooks(newBooks)
      })
      .catch(function () {
        alert('Delete failed')
      })
  }

  if (loading) return <p>Loading books...</p>
  if (error) return <p style={{ color: '#dc2626' }}>{error}</p>

  return (
    <div className="card">
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
        <div>
          <h1 className="page-title">Books</h1>
          <p className="muted">Manage your books. Search, edit, delete, and view full descriptions.</p>
        </div>
        <Link to="/add" className="btn btn-primary">+ Add Book</Link>
      </div>

      <form onSubmit={handleSearch} className="toolbar" style={{ marginTop: '1rem' }}>
        <input
          type="text"
          placeholder="Search by title or author"
          value={keyword}
          onChange={function (e) {
            setKeyword(e.target.value)
          }}
        />
        <button type="submit" className="btn btn-secondary">Search</button>
        <span className="tag">{books.length} books</span>
      </form>

      {books.length === 0 ? (
        <p className="muted">No books found.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Category</th>
                <th>Price</th>
                <th>Rating</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {books.map(function (book) {
                const priceStr = book.price != null ? '₹ ' + book.price.toFixed(2) : '-'
                const ratingStr = book.rating != null ? book.rating : '-'
                const desc = book.description || ''
                const shortDesc = desc.length > 80 ? desc.slice(0, 80) + '...' : desc

                return (
                  <tr key={book.id}>
                    <td><strong>{book.title}</strong></td>
                    <td>{book.author}</td>
                    <td>{book.category || '-'}</td>
                    <td>{priceStr}</td>
                    <td>{ratingStr}</td>
                    <td style={{ minWidth: '260px' }}>
                      {desc === '' ? (
                        <span className="muted">-</span>
                      ) : (
                        <details>
                          <summary style={{ cursor: 'pointer' }}>{shortDesc}</summary>
                          <div style={{ marginTop: '0.5rem' }}>{desc}</div>
                        </details>
                      )}
                    </td>
                    <td>
                      <div className="row-actions">
                        <Link to={'/edit/' + book.id} className="btn btn-primary">Edit</Link>
                        <button type="button" className="btn btn-danger" onClick={function () { handleDelete(book.id) }}>Delete</button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default BookList
