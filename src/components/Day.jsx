import React from 'react'

const Day = (props) => {


    
    const tr=new Date().toDateString();
  return (
    <div className='flex flex-col w-[320px] bg-stone-300 rounded-3xl  items-center'>
      
        Task: {props.tasks}

      <div>
        showing the props drilling methods 
      </div>
    </div>
  )
}

export default Day
