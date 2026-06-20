import React from 'react'

const Card1 = (props) => {
  return (
    <>
    <div className='h-[300px] w-[300px] bg-white rounded-[20px] p-3'>
      <div className='h-[200px] w-[280px] bg-yellow-100 rounded-[20px] pt-4 '>
        <img src={props.img} alt="" />
        <h1><b> {props.name}</b></h1>
        <h1><b> {props.p}</b></h1>
           <h1><b> {props.date}</b></h1>
           <br />
           <button className='h-10 bg-lime-300'><b>loding page</b></button>
      </div>
 
  <br />
 <h1><b>EXPLOR</b></h1>
</div>
 
    </>
  )
}

export default Card1
