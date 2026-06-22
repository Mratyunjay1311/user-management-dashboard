import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import { Routes, Route } from "react-router-dom";
import Dashboard from './pages/Dashboard'
import AddUser from './pages/AddUser'
import EditUser from './pages/EditUser'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
    <Route path="/" element={<Dashboard/>} />
      <Route path="/add-user" element={<AddUser />} />
      <Route path="/edit/:id" element={<EditUser />} />
      </Routes>
    </>
  )
}

export default App
