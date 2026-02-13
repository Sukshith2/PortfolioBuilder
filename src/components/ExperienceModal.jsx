import React from 'react'
import Input from './input'
import Button from './Button'

const ExperienceModal = ({experience, setExperience, showModal, setShowModal, portfolio, setPortfolio}) => {
  if(!showModal) return null;

  return (
    <div className='fixed inset-0 bg-black bg-opacity-40 flex justify-center item-center'>
      <div className='bg-white h-auto p-6 rounded-xl w-7xl'>
      <h3 className='text-lg font-medium mb-4'> Add Experience</h3>
      <div className='flex flex-wrap gap-4 mb-4'>
      <Input placeholder="Role" value={experience.role} 
      onChange={(e) => setExperience({...experience, role:e.target.value})}/>
      <Input placeholder="Company" value={experience.company} 
      onChange={(e) => setExperience({...experience, company:e.target.value})}/>
      <Input placeholder="Duration" value={experience.duration} 
      onChange={(e) => setExperience({...experience, duration:e.target.value})}/>
</div>
<textarea placeholder="Describe role" className="w-full p-2 border rounded" value={experience.roleDescription} onChange={(e)=>setExperience({
  ...experience, roleDescription: e.target.value})} rows={4}></textarea>

      <div className='flex justify-end gap-2'>
        <Button variant="secondary" onClick={()=>setShowModal(false)}>Cancel</Button>
        <Button variant="primary" onClick={()=>{
          setPortfolio({...portfolio, experience: [...portfolio.experience, experience],});
          setExperience({role:'', company: '', duration:'', roleDescription:''}); setShowModal(false)
        }}>Save</Button>
      </div>
  </div>

    </div>
  )
}

export default ExperienceModal
