import React from 'react'
import { useState } from 'react'


const Note = () => {
    const [heading, Setheading] = useState("");
    const [details, Setdetails] = useState("");
    const [task, Settask] = useState([]);
    const sumitHandler = (e) => {
        e.preventDefault();
        if (!heading || !details) return;
        Settask([...task, { heading, details }]);
        Setheading("");
        Setdetails("");
    };

    return (
        <>
            <section className='h-[1000px] bg-black'>
                <br />
                <br />
                <div className='h-[400px] bg-white w-[600px] justify-self-center'>
                    <h1 className='text-3xl flex  *: ml-56 '><b>📝 MY NOTE</b>
                    </h1>
                    <br />
                    <form onSubmit={sumitHandler}>
                        <label className='block text-sm font-medium leading-6 text-gray-900 py-2 ml-4' ><b> HEADING</b></label>
                        <input type="text" className='h-12 w-[550px]  rounded-md border-gray-400 border ml-4 py-3 '
                            name='heading'
                            value={heading}
                            onChange={(e) => Setheading(e.target.value)}
                            placeholder='inter your headindg' />
                        <br />
                        <br />
                        <label className='block text-sm font-medium leading-6 text-gray-900 py-2 ml-4' ><b> DEATAILS</b></label>
                        <input type="text" className='h-[100px] w-[550px]  rounded-md border-gray-400 border ml-4 py-3'

                            value={details}
                            onChange={(e) => Setdetails(e.target.value)}
                            placeholder='inter your headindg' />
                        <br />
                        <br />
                        <button type='submit' className=' h-10 w-96  rounded-md border-gray-800  bg-blue-600 ml-14 hover:bg-blue-600 ' ><b>SAVE NOTE</b></button>

                    </form>


                </div>
                <section>
                    <h1><b>YOUR NOTES</b></h1>
                    {task.map((item, index) => (
                        <div
                            key={index}
                            className='h-[300px] w-[250px] mt-6 bg-yellow-200 rounded-sm border-purple-400'>
                            <h1 className='text-2xl font-bold text-black text-center'>
                                {item.heading}
                            </h1>
                            <p className='text-lg text-gray-400 text- bg-center'>
                                {item.details}
                            </p>
                        </div>
                    ))}

                </section>







            </section>


        </>
    )
}

export default Note
