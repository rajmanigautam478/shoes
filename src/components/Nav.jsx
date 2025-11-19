import React from 'react'
// import image from '../assets/img.jpeg'
import { SiNike } from "react-icons/si";

const Nav = () => {
  return (
    <>
    <nav className='flex  justify-between px-8  text-center bg-amber-400 h-14 py-5 ' >
        <div>
<SiNike size={25} />

        </div>
        <div>
<ul className='flex justify-evenly gap-8 '>
    <li>Menu</li>
    <li>Location</li>
    <li>About</li>
    <li>Contact</li>
</ul>
        </div>
        <div>
<button className='border border-black px-4 py-1 bg-red-500 rounded-2xl'>login</button>
        </div>
    </nav>
    </>
  )
}

export default Nav