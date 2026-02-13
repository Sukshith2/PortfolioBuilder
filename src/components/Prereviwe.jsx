import React from 'react'

const Prereviwe = ({portfolio}) => {
  return (
    <div className='bg-white p-6 rounded-xl shadow'>
       
        <h2 className='text-2xl font-bold'>{portfolio.name }</h2>
         <div className='flex items-center justify-between gap-2 mb-3'>
         <p className='text-gray-600 font-medium'>{portfolio.role }</p>
         <p className='text-gray-600 font-medium'>{portfolio.email }</p>
         <p className='text-gray-600 font-medium'>{portfolio.phone }</p>
         <p className='text-gray-600 font-medium'>{portfolio.website}</p>
         <p className='text-gray-600 font-medium'>{portfolio.linkedin}</p>
       
        </div>
        <p className='text-gray-700'>{portfolio.bio }</p>

{
  portfolio.experience && portfolio.experience.length > 0 && ( 
    <div className='mt-6'>
      <h3 className='text-xl font-semibold mb-3'>Experience</h3>
      {portfolio.experience.map((exp, index)=> {
        return (
        <div key={index} className='mb-4'>
          <p className='font-semibold'>{exp.role}</p>
          <p className="text-gray-600">{exp.company} - <span className='text-gray-500 text-sm'>{exp.startDate} - {exp.isPresent ? "Present" : exp.endDate}</span> </p>
          <p className="text-gray-700">{exp.roleDescription}</p>
          
        </div>
        )
      }) 
      
    }
      </div>   


  )}
      
    </div>
  )
}

export default Prereviwe;
