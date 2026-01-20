import React from 'react'
import { IoLogoFacebook  } from "react-icons/io5";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
const Footer = () => {
  return (
 
    <>

<div className='w-5/6 h-0.5 bg-zinc-800 m-auto my-5 rounded-2xl'> </div>

<div className=' w-5/6 m-auto'>  
<div className=' px-4 py-3 flex justify-between'>
<div className='flex gap-5'>
<IoLogoFacebook />
<FaInstagram />
<FaLinkedin />
</div>
<div>  © {new Date().getFullYear()} Your Company Name. All rights reserved.</div>

</div>
    </div>
    </>
  )
}

export default Footer