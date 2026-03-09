import { useState } from 'react'
import { summarizeText } from '../api/bookApi'

function AISummarizer() {
  const [text, setText] = useState('')
  const [summary, setSummary] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  function handleSummarize() {
    if (text.trim() === '') {
      setError('Enter some text first')
      return
    }
    setError(null)
    setSummary('')
    setLoading(true)

    summarizeText(text.trim())
      .then(function (res) {
        setSummary(res.data.summary || '')
      })
      .catch(function (err) {
        if (err && err.response && err.response.data && err.response.data.message) {
          setError(err.response.data.message)
        } else {
          setError('Summarization failed. Check backend and internet.')
        }
      })
      .finally(function () {
        setLoading(false)
      })
  }

  return (
    <div className="card">
      <h1 className="page-title">AI Summarizer</h1>
      <p className="muted" style={{ marginBottom: '1rem' }}>
        Paste a long book description below and get a short AI-generated summary.
      </p>
      {error && <p style={{ color: '#dc2626', marginBottom: '1rem' }}>{error}</p>}
      <div className="form-group" style={{ marginBottom: '1rem' }}>
        <label>Book description (long text)</label>
        <textarea
          rows="8"
          value={text}
          onChange={function (e) {
            setText(e.target.value)
          }}
          placeholder="Paste or type a long description here..."
          style={{ width: '100%', maxWidth: '650px' }}
        />
      </div>
      <button
        type="button"
        className="btn btn-primary"
        onClick={handleSummarize}
        disabled={loading}
      >
        {loading ? 'Generating...' : 'Generate Summary'}
      </button>
      {summary !== '' && (
        <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(34, 197, 94, 0.08)', border: '1px solid rgba(34, 197, 94, 0.25)', borderRadius: '14px', maxWidth: '650px' }}>
          <strong>Summary:</strong>
          <p style={{ marginTop: '0.5rem' }}>{summary}</p>
        </div>
      )}
    </div>
  )
}

export default AISummarizer
