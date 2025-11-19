import React from 'react'
import image from '../assets/img.jpeg'
const Hero = () => {
  return (
    <>
<div className='flex  items-center justify-between px-15 py-8'>
     <div className='w-1/2'>
<h1 className='text-5xl font-bold  mb-4'> Your Feet <br /> Deserve The <br /> Best</h1>
<p className='text-2xl font-medium mb-4'>YOUR FEET 
DESERVE
THE BEST
YOUR FEET DESERVE THE BEST AND WE’RE HERE TO <br /> HELP YOU WITH OUR SHOES.YOUR FEET DESERVE  <br />THE BEST AND WE’RE HERE TO HELP YOU WITH <br />
OUR SHOES.
Shop Now
Category
Also Available On</p>
<button className='border border-black px-4 py-1 bg-red-500 mr-2 '>Shop Now</button>
<button className='border px-4 py-1'>Categery</button>
    </div>
     <div className='w-1/2'>
<img src={image} alt="images" className='w-120 mt-10 ml-12' />
    </div>  

</div>
</>
  )
}

export default Hero