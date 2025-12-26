import React from 'react'
import Task from './components/task'
import Menu from './components/Menu'
import Day from './components/Day'


const App = () => {
  return (
    <div className='bg-[#DDE6D8] p-10 h-screen ' >
       <div className=' bg-slate-900 border-neutral-50 h-full rounded-4xl  flex justify-between p-2 '>
         <Menu/>
        <Task name="vishnu"/>  
      
        <Day/>
       </div>

    </div>
  )
}

export default App
