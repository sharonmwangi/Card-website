import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Apply from './pages/Apply'
import PillarDetail from './pages/PillarDetail'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/apply" element={<Apply />} />
        <Route path="/pillar/:id" element={<PillarDetail />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App