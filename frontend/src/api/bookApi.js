import axios from 'axios'

// Backend runs on port 8080
const BASE_URL = 'http://localhost:8080/api'

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Book APIs
export function getBooks() {
  return api.get('/books')
}

export function getBookById(id) {
  return api.get('/books/' + id)
}

export function addBook(book) {
  return api.post('/books', book)
}

export function updateBook(id, book) {
  return api.put('/books/' + id, book)
}

export function deleteBook(id) {
  return api.delete('/books/' + id)
}

export function searchBooks(keyword) {
  return api.get('/books/search', { params: { keyword: keyword } })
}

// Auth APIs
export function signup(username, password) {
  return api.post('/auth/signup', { username: username, password: password })
}

export function login(username, password) {
  return api.post('/auth/login', { username: username, password: password })
}

// AI summarizer API
export function summarizeText(text) {
  return api.post('/ai/summarize', { text: text })
}
