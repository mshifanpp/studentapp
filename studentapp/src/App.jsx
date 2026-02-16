import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Add from './assets/components/Add'
import View from './assets/components/View'
import Navbar from './assets/components/Navbar'
import { Route, Routes } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <Routes>
        <Route path="/adder" element={<Add/>}/>
        <Route path="/view" element={<View/>}/>
      </Routes>
    </>
  )
}

export default App
