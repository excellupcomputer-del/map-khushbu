import React from 'react'

const Card2 = (props) => {
  return (
    <div>
      <div className='h-[300px] w-[300px] bg-white rounded-[20px] p-3'>
<div className='h-[300px] w-[300px] bg-amber-200 rounded-2xl'></div>
  <h1><b> {props.name1}</b></h1>
        <h1><b> {props.p1}</b></h1>
           
 </div>
 <button><b>EXPLOR</b></button>
    </div>
  )
}

export default Card2
