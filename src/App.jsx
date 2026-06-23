import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Chapter from './pages/Chapter.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/chapter/:chapterId" element={<Chapter />} />
    </Routes>
  )
}
