
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Loyout from './components/Loyout'
import Students from './pages/Students'
import Dostlar from './pages/Dostlar'
import Boglanish from './pages/Boglanish'
import Teachers from './pages/Teachers'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Loyout />}>
            <Route path='students' element={<Students />} />
            <Route path='teachers' element={<Teachers />} />
            <Route path='dostlar' element={<Dostlar />} />
            <Route path='boglanish' element={<Boglanish />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
