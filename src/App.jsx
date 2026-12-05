
import { BrowserRouter, Routes, Route } from 'react-router'

import Inicio from './paginas/Inicio.jsx'
import Login from './paginas/Login.jsx'
import Registro from './paginas/Registro.jsx'
import Home from './paginas/Home.jsx'
import AgregarGasto from './paginas/AgregarGasto.jsx'
import './App.css'

function App() {
  return (
    <div className="app-mobile">
    <BrowserRouter>
      {/* **************** Las rutas conectan cada pantalla con su dirección **************** */}
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/home" element={<Home />} />
        <Route path="/AgregarGasto" element={<AgregarGasto />} />
        <Route path="/EditarGasto/:id" element={<AgregarGasto />} />
        
      </Routes>
    </BrowserRouter>
    </div>
  )
}

export default App