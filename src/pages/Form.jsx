import React, { useState } from 'react'
// import { useState } from 'react';
const Form = () => {
  const [name, setname] = useState("");
  const handlesumit = (khushi) => {
    khushi.prevenDefault;
    console.log("form sumitted", name);
    setname("");

  }
  const handlchange = (event) => {
    setname(event.target.value);
    console.log("input value changed:");
    console.log(event.target.value);

  }
  return (
    <>

      <section className='h-[500px] bg-gray-100 mt-10'>

        <h1 ><b>FORM HEADING →</b></h1>
        <br />

        <form onSubmit={handlesumit}>
          <label htmlFor=""> <b className='hover:bg-pink-200' >NAME</b>:</label>

          <input onChange={handlchange} className='h-10 w-[250px]  rounded-xl border-blue-400 border ml-4 py-2' type="text" placeholder='  inter your name' />
          <br />
          <br />
          <label htmlFor=""> <b className='hover:bg-pink-200
            -200'>CLASS</b>:</label>
          <input className='h-10 w-[250px]  rounded-xl border-blue-400 border ml-4 py-3' type="text" placeholder='  inter your name' />
          <br />
          <br />
          <label htmlFor=""> <b className='hover:bg-pink-200'
          >AGE..</b>:</label>
          <input className='h-10 w-[250px]  rounded-xl border-blue-400 border ml-4 py-2' type="text" placeholder='  inter your name' />
          <br />
          <br />
          <label htmlFor=""> <b className='hover:bg-pink-200'
          >NUM.</b>:</label>
          <input className='h-10 w-[250px]  rounded-xl border-blue-400 border ml-4 py-2' type="text" placeholder='  inter your name' />
          <br />
          <br />
          <button className=' bg-blue-400  text-white py-2 rounded-xl hover:bg-red-600 h-10 w-[100px]' >RESTART</button>
          
          <button className=' bg-blue-400 text-white py-2 rounded-xl hover:bg-red-600 h-10 w-[100px] '>SUMITE</button>




        </form>

      </section>

    </>
  )
}

export default Form
