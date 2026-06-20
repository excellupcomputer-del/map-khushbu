import React from 'react'

const Map = () => {
  const data = [
    {
      name: "khushbu" , 
      age : "20",
      address : "nagpur",
      number : "456878990",
      
    }
  ]

  return (
    <>
      <div className='h-[700px] flex justify-center items-center  bg-cyan-400  '>
        <table border="4" className='border-collapse  border-2  '>
          <tr>

            <th className="border border-white px-4 py-2"><b>NAME</b></th>
            <th className="border border-white px-4 py-2"><b>AGE</b></th>
            <th className="border border-white px-4 py-2"><b>ADDRESS</b></th>
            <th className="border border-white px-4 py-2"><b>NUMBER</b></th>

          </tr>

          <tr className='border-3'>
            <td className="border border-white px-4 py-2">KANAK</td>
            <td className="border border-white px-4 py-2">17</td>
            <td className="border border-white px-4 py-2">KATANGI</td>
            <td className="border border-white px-4 py-2">6889717076</td>
          </tr>
          <tr className='border-2'>
            <td className="border border-white px-4 py-2">KANAK</td>
            <td className="border border-white px-4 py-2">17</td>
            <td className="border border-white px-4 py-2">KATANGI</td>
            <td className="border border-white px-4 py-2">66889717076</td>
          </tr>

          {data.map((item, index) => (
        <tr key={index}>
          
          <td className="border border-white px-4 py-2"  >{item.name}</td>
          <td className="border border-white px-4 py-2">{item.age}</td>
          <td className="border border-white px-4 py-2">{item.address}</td>
          <td className="border border-white px-4 py-2">{item.number}</td>
        </tr>
        ))}

        </table>
        
        

      </div>
    </>
  );
};

export default Map
