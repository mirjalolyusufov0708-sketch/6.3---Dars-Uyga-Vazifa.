import Link from 'next/link'
import React from 'react'

function Navbar() {
  return (
    <div className=' py-5 px-30 flex justify-between items-center shadow-indigo shadow-xl'>
      <Link className='text-3xl font-extrabold text-indigo-600' href={"/"}>BlogSite</Link>
      <nav className='flex items-center gap-4'>
        <Link className='font-bold text-indigo-600 text-[20px]' href={"/"}>Blog</Link>
        <Link className='font-bold text-indigo-600 text-[20px]' href={"/login"}>Login</Link>
        <Link className='font-bold text-white text-[20px] bg-indigo-800 py-2 px-2 rounded-2xl' href={"/register"}>Register</Link>
      </nav>
    </div>
  )
}

export default Navbar