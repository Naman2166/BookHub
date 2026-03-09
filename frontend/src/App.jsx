import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import RequireAuth from './components/RequireAuth'
import BookList from './pages/BookList'
import AddBookForm from './pages/AddBookForm'
import EditBookForm from './pages/EditBookForm'
import AISummarizer from './pages/AISummarizer'
import Login from './pages/Login'
import Signup from './pages/Signup'

function App() {
  return (
    <>
      <Navbar />
      <main className="container page">
        <Routes>
          <Route path="/" element={<BookList />} />
          <Route path="/books" element={<BookList />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/add" element={<RequireAuth><AddBookForm /></RequireAuth>} />
          <Route path="/edit/:id" element={<RequireAuth><EditBookForm /></RequireAuth>} />
          <Route path="/summarizer" element={<RequireAuth><AISummarizer /></RequireAuth>} />
        </Routes>
      </main>
    </>
  )
}

export default App
