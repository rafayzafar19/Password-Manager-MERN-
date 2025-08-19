import React from 'react'

const Navbar = () => {
  return (
    <div className='fixed top-0 w-screen bg-blue-950 text-white p-4 font-bold text-center'>
        {/* {`<PassOP> - Password Manager`} */}
        <span className='text-green-500'>{`<`}</span>
        <span>Pass</span>
        <span className='text-green-500'>{`OP/>`}</span>
        <span> - Password Manager</span>
    </div>
  )
}

export default Navbar
