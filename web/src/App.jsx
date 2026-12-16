import '@/styles/App.css'
import { Route, Routes } from 'react-router-dom'
import Home from '@/pages/Home'
import Mountains from '@/pages/Mountains'

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Home />}
      />
      <Route
        path="/montagnes"
        element={<Mountains />}
      />
    </Routes>
  )
}

export default App
