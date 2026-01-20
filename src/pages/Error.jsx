import React from 'react'
import { useRouteError ,Link} from 'react-router-dom'

const Error = () => {


    const error = useRouteError() 
    console.log(error)
  return (

    <>
        <h1 className='flex justify-center '>error page</h1>
      {error && <p>{error.data}</p>}
<Link to='/'><button className='py-2 px-4 bg-amber-50 text-gray-950 rounded-xl'>go back</button></Link>
    </>

  )
}

export default Error