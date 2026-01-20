
import "./App.css"
import { createBrowserRouter, RouterProvider } from "react-router-dom"

import './index.css'
import Home from "./pages/Home"
import Contact from "./pages/Contact"
import Country from "./pages/Country"
import About from "./pages/About"
import Applayout from "./componrnts/Applayout"
import Error from "./pages/Error"


function App() {
const router = createBrowserRouter([
{
  path:'/',
  element:<Applayout/>,
  errorElement:<Error/>,
  children:[
{
  path:'/',
  element:<Home/>
},
{
  path:'contact',
  element:<Contact/>
}
,{
  path:'country',
  element:<Country/>
},{
  path:"about",
  element:<About/>
}]
 },
])


  return (
  <>
  <RouterProvider router={router}>
    
  </RouterProvider>
  
  </>
  )
}

export default App
