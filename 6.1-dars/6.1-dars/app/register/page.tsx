import Link from 'next/link'
import React from 'react'

function Register() {
  return (
    <>
      <form className='border w-100 mx-auto py-5 px-5 mt-5 shadow-2xl shadow-indigo-500 flex flex-col items-center gap-5 rounded-3xl'>
        <input type="email" className='rounded-2xl border w-full py-3 px-5 text-[17px]' placeholder='Email...' required />
        <input type="password" className='rounded-2xl border w-full py-3 px-5 text-[17px]' placeholder='Password...' />
        <button className='bg-indigo-500 w-full py-4 rounded-4xl text-[17px] text-white'>Register</button>
        <Link href={"/login"}>If you have registered, please log in.</Link>
      </form>

    </>
  )
}

export default Register