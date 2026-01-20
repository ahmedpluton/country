import React from "react";
import { NavLink } from "react-router-dom";

const Headers = () => {
  return (
    <>
      <div className="p-3 rounded-3xl mt-3 w-5/6 m-auto justify-between bg-zinc-800 flex">
        <div>
          <NavLink to="/"  className="flex" >
        
            <h1 className="font-black stroke-[#243c5a] flex items-center">WORLD ATLAS</h1>
          </NavLink>
        </div>
        <div >
          <nav>
            <ul className="flex gap-5">
              <li className='font-black hover:text-neutral-300'><NavLink to='/'> HOME</NavLink></li>
              <li className='font-black hover:text-neutral-300'><NavLink to='/about' className='font-black'>ABOUT </NavLink></li>
              <li className='font-black hover:text-neutral-300'><NavLink to='/country' className='font-black'>COUNTRY </NavLink></li>
              <li className='font-black hover:text-neutral-300'><NavLink to='/contact' className='font-black'> CONTACT </NavLink></li>
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Headers;
