import React from 'react'
import { useRouteError ,Link} from 'react-router-dom'

const Error = () => {


    const error = useRouteError() 
    console.log(error)
  return (

    <>
        <h1>error page</h1>
   
<Link to='/'><button className='btn'>go back</button></Link>
    </>

  )
}

export default Error