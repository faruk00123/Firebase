import React from 'react'
import { Link } from 'react-router'
import Logout from './components/Logout'
import UserAcces from './components/UserAcces'



const App = () => {
  return (
    <>
    <div className='flex flex-col w-full h-screen m-auto items-center justify-baseline'>
     <div className='grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 list-none'>
          <li className='p-5'><Link className='bg-green-500 py-1 px-4 rounded text-xl text-white hover:bg-green-600 font-bold' to="/register">Register</Link></li>
          <li className='p-5'><Link className='bg-green-500 py-1 px-4 rounded text-xl text-white hover:bg-green-600 font-bold' to="/login">Login</Link></li>
          <li className='p-5'><Link className='bg-green-500 py-1 px-4 rounded text-xl text-white hover:bg-green-600 font-bold' to="/dashboard">Dashboard</Link></li>
          <li className='p-5'><Link className='bg-green-500 py-1 px-4 rounded text-xl text-white hover:bg-green-600 font-bold' to="/bloges">Bloges Page</Link></li>
          <li className='p-5'><Link className='bg-green-500 py-1 px-4 rounded text-xl text-white hover:bg-green-600 font-bold' to="/user-profile">Profile</Link></li>
          <li className='p-5'><Link className='bg-green-500 py-1 px-4 rounded text-xl text-white hover:bg-green-600 font-bold' to="/update-profile">UpdateProfile</Link></li>
          <li className='p-5'><Link className='bg-green-500 py-1 px-4 rounded text-xl text-white hover:bg-green-600 font-bold' to="/update-password">UpdatePassword</Link></li>
          <li className='p-5'><Link className='bg-green-500 py-1 px-4 rounded text-xl text-white hover:bg-green-600 font-bold' to="/sent-password-email">SendPasswordResetEmail</Link></li>
          <li className='p-5'><Link className='bg-green-500 py-1 px-4 rounded text-xl text-white hover:bg-green-600 font-bold' to="/sent-link-login">SentLinkLogin</Link></li>
          <li className='p-5'><Link className='bg-green-500 py-1 px-4 rounded text-xl text-white hover:bg-green-600 font-bold' to="/sent-link-login">PasswordLess Sign-in</Link></li>
     </div>

     <div>
      <UserAcces/>
      <Logout/>
     </div>
     </div>
    </>
  )
}

export default App