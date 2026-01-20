import React from 'react'
import { useState ,useEffect,useTransition } from 'react'
import { getallcontries } from '../api/Countryapi'


const Country =  () => {

 const [isloading , startTransition] = useTransition()
 const [countries, setcountries] = useState([])
useEffect( ()=>{
startTransition( async ()=>{
 const res =  await getallcontries()
console.log(res)
setcountries(res.data)
})

  },[])

  if(isloading){
    return <h1>loading...</h1>
  }
  return (
    <>
    
    
    
    </>
  )
}

export default Country