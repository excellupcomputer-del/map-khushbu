import React from 'react'

const Nav = () => {
  return (
    <div>
        <section className='h-29 text-white text-[30px]  '>
      <nav className=' flex justify-between bg-pink-600'>
        <a className='hover:bg-blue-700 ' href="#home">HOME</a>
        <a  className='hover:bg-blue-700 ' href="">ABOUT</a>
        <a  className='hover:bg-blue-700 ' href="">MENU</a>
        <a className='hover:bg-blue-700 ' href="">WHERE</a>
      </nav>

      </section>
    </div>
  )
}

export default Nav
