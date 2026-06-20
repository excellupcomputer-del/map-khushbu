import React from 'react'
import { useState } from 'react'
const Counter = () => {
  const [count, setcount] = useState(0);


  return (
    <>
      <section className='h-[300px] bg-cyan-300 ' >

        <div className='h-[300px] w-[400px] bg-white rounded-2xl -mt-20'>

          <h1><b className='text-red-500 text-3xl'>COUNTER APP🖥️</b></h1>

          <div className='h-[200px] w-[300px] bg-emerald-1        00 rounded-2xl mt-8'>{count}</div>

          <button className='bg-blue-500 text-white px-4 py-2 rounded ' onClick={() => { setcount(count + 1) }} >inc</button>
          <button className='bg-pink-500 text-white px-4 py-2 rounded ' onClick={() => {
            if (count > 0) {
              setcount(count - 1);
            }
          }} >dec</button>
          
<button className='bg-green-500 text-white px-4 py-2 rounded ' onClick={() => { 
  {
    if ( count >=0)
    setcount(count>=0)} 
    }} >reset</button>
        </div>
      </section>
    </>
  )
}

export default Counter
