import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { addBook } from '../api/bookApi'

function AddBookForm() {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [category, setCategory] = useState('')
  const [price, setPrice] = useState('')
  const [rating, setRating] = useState('')
  const [description, setDescription] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  function handleChange(e) {
    const name = e.target.name
    const value = e.target.value
    if (name === 'title') setTitle(value)
    else if (name === 'author') setAuthor(value)
    else if (name === 'category') setCategory(value)
    else if (name === 'price') setPrice(value)
    else if (name === 'rating') setRating(value)
    else if (name === 'description') setDescription(value)
  }

  function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    setSubmitting(true)

    const book = {
      title: title.trim(),
      author: author.trim(),
      category: category.trim() || null,
      description: description.trim() || null
    }
    if (price !== '') book.price = parseFloat(price)
    if (rating !== '') book.rating = parseFloat(rating)

    addBook(book)
      .then(function () {
        navigate('/books')
      })
      .catch(function (err) {
        setError(err.response && err.response.data && err.response.data.message ? err.response.data.message : 'Failed to add book')
      })
      .finally(function () {
        setSubmitting(false)
      })
  }

  return (
    <div className="card">
      <h1 className="page-title">Add Book</h1>
      {error && <p style={{ color: '#dc2626', marginBottom: '1rem' }}>{error}</p>}
      <form onSubmit={handleSubmit} style={{ maxWidth: '500px' }}>
        <div className="form-group">
          <label>Title *</label>
          <input name="title" value={title} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Author *</label>
          <input name="author" value={author} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Category</label>
          <input name="category" value={category} onChange={handleChange} placeholder="e.g. Fiction" />
        </div>
        <div className="form-group">
          <label>Price</label>
          <input name="price" type="number" step="0.01" min="0" value={price} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Rating (0-5)</label>
          <input name="rating" type="number" step="0.1" min="0" max="5" value={rating} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea name="description" rows="4" value={description} onChange={handleChange} />
        </div>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Saving...' : 'Add Book'}
        </button>
      </form>
    </div>
  )
}

export default AddBookForm
