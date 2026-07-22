import React from 'react'
import Home from './components/Hero'
import AiDemo from './components/AIdemo'
import TopLocations from './components/bentogrid'
import CtaSection from './components/Ctasection'
import Loader from './components/Loader'

const home = () => {
  return (
    <div>
         <Home />
         <AiDemo />
         <TopLocations />
         <CtaSection/>
    </div>
  )
}

export default home