import { Routes,Route } from 'react-router-dom'
import React from 'react'
import Home from './home'
import Planner from './planner'
import Loader from './components/Loader'
import { useState } from 'react'

const App = () => {
  const [loading, setLoading] = useState(true);
  return (
    <div>
       {loading && <Loader onComplete={() => setLoading(false)} />}
       <Routes>
           <Route path='/' element={<Home/>} />
           <Route path='/planner' element={<Planner/>} />
       </Routes>
    </div>
  )
}

export default App