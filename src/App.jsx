import { Routes,Route } from 'react-router-dom'
import React from 'react'
import Home from './home'
import Planner from './planner'

const App = () => {
  return (
    <div>
       <Routes>
           <Route path='/' element={<Home/>} />
           <Route path='/planner' element={<Planner/>} />

       </Routes>
    </div>
  )
}

export default App