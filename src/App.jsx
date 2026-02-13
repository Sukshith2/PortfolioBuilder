import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Form from './components/Form'
import Prereviwe from './components/Prereviwe'

function App() {

  const [portfolio, setPortfolio] = useState({
    name: '',
    email: '',
    role: '',
    bio : '',
    experience : [],
    
  });
  
  return (
    <>
    <div className='min-h-screen p-6 bg-gray-100'>
      <h1 className='text-3xl font-bold text-center mb-6'>sdhbdsjbhdsjbh</h1>
      <div className='grid md:grid-cols-2 gap-6'>
        <Form portfolio={portfolio} setPortfolio={setPortfolio} />
        <Prereviwe portfolio={portfolio} />

      </div>


    </div>
    </>
  )
}

export default App
