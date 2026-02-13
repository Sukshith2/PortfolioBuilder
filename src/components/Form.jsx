import React from 'react'
import Input from './input'
import Button from './Button'
import { useState } from 'react'
import ExperienceModal from './ExperienceModal'


const Form = ({portfolio, setPortfolio}) => {

const [experience, setExperience] = useState({role: '', company: '', duration:'', roleDescription:''})

const [showModal, setShowModal] = useState(false)



  return (
    <div className='bg-white p-6 shadow rounded-xl'>
      <h2 className='text-xl font-semibold mb-4'>Your Details</h2>
    <div className='flex flex-wrap gap-4 mb-4'>
     <Input value={portfolio.name}  placeholder='Your Name'
      onChange={(e) => setPortfolio({...portfolio, name:e.target.value})} />
      <Input value={portfolio.role} placeholder='Your Role' 
     onChange={(e) => setPortfolio({...portfolio, role:e.target.value})}/>
     <Input value={portfolio.email} placeholder='Your Email'
      onChange={(e) => setPortfolio({...portfolio, email:e.target.value})} />
     <Input value={portfolio.phone} placeholder='Your Phone'
      onChange={(e) => setPortfolio({...portfolio, phone:e.target.value})} />
     <Input value={portfolio.website} placeholder='Your Website'
      onChange={(e) => setPortfolio({...portfolio, website:e.target.value})} />
      <Input value={portfolio.linkedin} placeholder='Your LinkedIn Profile'
      onChange={(e) => setPortfolio({...portfolio, linkedin:e.target.value})} />

      </div>

     <textarea className='w-full p-2 border rounded' placeholder='Sort Bio'
      value={portfolio.bio}
     onChange={(e) => setPortfolio({...portfolio, bio:e.target.value})}  
     rows={4}></textarea>


     {/* /* Experience Section */}
     <div className='mt-6'>
      <h3 className='text-lg font-semibold mb-3'>Experience</h3>
      <Button variant='success' onClick={()=> setShowModal(true) }>+Add Experience</Button>
     </div>
      <ExperienceModal experience={experience} setExperience={setExperience} showModal={showModal} setShowModal={setShowModal}
       portfolio={portfolio} setPortfolio={setPortfolio}/>
      
    </div>
  )
}

export default Form
