import React from 'react'

const Prereviwe = ({portfolio}) => {
  return (
    <div className='bg-white p-6 rounded-xl shadow'>
       
        <h2 className='text-2xl font-bold'>{portfolio.name || "your Name "}</h2>
         <div className='flex items-center gap-2'>
        <p className='text-gray-700'>{portfolio.email || "Your Email"}</p>
        <p className='text-gray-700'>{portfolio.role || "Your Role"}</p>
        </div>
        <p className='text-gray-700'>{portfolio.bio || "Your bio will appear here..."}</p>
      
    </div>
  )
}

export default Prereviwe;
