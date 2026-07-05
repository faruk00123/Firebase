import { getAuth } from 'firebase/auth'
import React from 'react'
import { Link } from 'react-router'

const Profile = () => {
  const {currentUser} = getAuth()
  return (
    <div className='flex flex-col h-screen w-full justify-center items-center'>
      <div className='shadow-md py-10 px-8 bg-pink-100 text-black rounded-md'>
          <h2 className='text-center pb-4 text-fuchsia-500 font-bold text-2xl '>User Profile Card</h2>
      <p className='text-blue-600 font-semibold text-xl'>Welcome, <span className='text-green-600 font-bold'>{currentUser?.displayName || "User"}</span></p>
      <div className='mt-2 space-y-1 text-pink-600'>
        <p>Email: <span className='text-green-600'>{currentUser?.email || "N/A"}</span></p>
        <p>Email-Verified: <span className='text-green-600'>{currentUser?.emailVerified ? "Yes":"No"}</span></p>
        <p>Photo: <span className='text-green-600'>{currentUser?.photoURL ? <img src={currentUser.photoURL} alt='Photo url'/> : <img src='https://randomuser.me/api/portraits/lego/2.jpg' alt='photo url'/>}</span></p>
        <p>Email-Id: <span className='text-green-600'>{currentUser?.uid || "N/A"}</span></p>
      </div>
      <Link to="/update-profile" className='bg-green-500 hover:bg-green-600 py-2 px-3 rounded-md text-center justify-center items-center flex mt-5 -mb-4'>Edti Profile</Link>
      </div>
    </div>
  )
}

export default Profile