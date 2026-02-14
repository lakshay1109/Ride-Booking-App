import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div>
      <div className="bg-cover bg-bottom bg-[url('/HomePage.jpg')] h-screen flex justify-between w-full flex-col">
        <img className='w-24 ml-8 mt-8' src="/uberLogo.png"></img>
        <div className='bg-white pb-7 py-5 px-4'>
          <h2 className='text-2xl font-bold'>Get Started with Uber!</h2>
          <Link to='/login' className='flex items-center justify-center w-full bg-black text-white py-3 rounded mt-4'>Continue</Link>
        </div>
      </div>
    </div>
  )
}

export default Home

