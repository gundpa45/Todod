import React from 'react'

const Day = () => {

    const tr=new Date().toDateString();
  return (
    <div className='flex flex-col w-[320px] bg-stone-300 rounded-3xl  items-center'>
      Day whats was it bro {tr}
    </div>
  )
}

export default Day
