import React from 'react'
import Nav from './component/Nav'
import Home from './pages/Home'
import Card1 from './pages/Card1'
import Card2 from './pages/Card2'
import Counter from './component/counter'
import Form from './pages/Form'
import Note from './component/Note'
import Map from './component/Map'


const App = () => {
  return (
    <>
      <div>
        {/* <Nav /> */}
        {/* <Home /> */}
        {/* <section className='h-[500px] min-w-full bg-red-300 flex items-center justify-center gap-5'>

          <Card1 name="web design" p="craft engaging  user friendly website"  />

          <Card1 name="web devlopment" p="craft engaging  user friendly website" />
        </section> */}


      </div>
      <div className='-mt-6'>

        {/* <Counter /> */}


      </div>
      {/* <Form />
      <Note/> */}
      <Map/>
    </>
  )
}

export default App
