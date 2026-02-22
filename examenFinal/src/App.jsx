import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import { Route, Routes } from 'react-router-dom'
import Partido from './Components/Partido'
import Formulario from './Components/Formulario'
import NavBar from './NavBar'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <NavBar/>
      <Routes>
        <Route path="/ejercicio1" element={<Partido/>}/>
        <Route path="/ejercicio2" element={<Formulario/>}/>
      </Routes>
    </>
  )
}

export default App
