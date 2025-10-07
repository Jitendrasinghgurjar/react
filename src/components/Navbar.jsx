import React from 'react'

const Navbar = () => {
  return (
    <div>
        <nav className='bg-green-500 flex  items-center justify-between py-5 px-10'>
  <h2 className='text-2xl'>sheryians</h2>
  <div className='flex gap-10 items-center'>
    <h4 className='text-2xl'>about</h4>
    <h4 className='text-2xl'>service</h4>
    <h4 className='text-2xl'>service</h4>
    <h4 className='text-2xl'>your account</h4>
  </div>

</nav>
    </div>
  )
}

export default Navbar