import React from 'react'
import Input from './input'


const Form = ({portfolio, setPortfolio}) => {
  return (
    <div className='bg-white p-6 shadow rounded-xl'>
      <h2 className='text-xl font-semibold mb-4'>Your Details</h2>

     <Input value={portfolio.name}  placeholder='Your Name'
      onChange={(e) => setPortfolio({...portfolio, name:e.target.value})} />
     <Input value={portfolio.email} placeholder='Your Email'
      onChange={(e) => setPortfolio({...portfolio, email:e.target.value})} />
     <Input value={portfolio.role} placeholder='Your Role' 
     onChange={(e) => setPortfolio({...portfolio, role:e.target.value})}/>

     <textarea className='w-full p-2 border rounded' placeholder='Sort Bio'
      value={portfolio.bio}
     onChange={(e) => setPortfolio({...portfolio, bio:e.target.value})}  
     rows={4}></textarea>

      
    </div>
  )
}

export default Form
