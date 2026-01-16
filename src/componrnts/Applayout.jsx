import React from 'react'

import Headers from './ui/Headers'
import Footer from './ui/Footer'
import { Outlet } from 'react-router-dom'

const Applayout = () => {
  return (
<>
<Headers/>
<Outlet/>
<Footer/>
</>
   
  )
}

export default Applayout