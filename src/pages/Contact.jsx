import React from 'react'
import { useState } from 'react';
const Contact = () => {
  const [showdata, setshowdata] = useState(null)
  
  const handleformsubmit = (formData)=>{
const data = Object.fromEntries(formData);
setshowdata(data)
console.log(showdata)
}



  return (
<>
<div className='gap-5 py-10'> 
  <h1 className=' font-black text-5xl items-center justify-center flex'>Contact Us</h1>
<div >

<form action={handleformsubmit} className=' w-5/6 m-auto  flex flex-col pt-15 gap-5  justify-center items-center'>

<input type="email" 
placeholder='enter your email'
className=' px-2 w-xl py-4 rounded-2xl border-b-2 border-zinc-700'
name='email'
autoComplete='flase'
required
/>

<input type="number" 
placeholder='Phone Number'
className='px-2 w-xl py-4 rounded-2xl border-b-2 border-zinc-700'
name='number'
autoComplete='flase'
required
/>

 <textarea
            name="message"
          
            placeholder="Enter your message"
            className="px-2 w-full max-w-xl py-4 rounded-2xl border-b-2 border-zinc-700"
            autoComplete="off"
            required 
/>

<input type="text"
placeholder='enter your location'
className=' px-2 w-xl py-4 rounded-2xl border-b-2 border-zinc-700'
name='location'
autoComplete='flase'
required
/>

<button type='submit' value='send'  className='px-6 py-4 rounded-4xl w-[50%] bg-zinc-900 text-gray-50'>send now</button>

</form>
</div>
</div>
</>

  )
}

export default Contact