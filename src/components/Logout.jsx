import { getAuth, signOut } from 'firebase/auth'
import React, { useState } from 'react'
import ami from '../firebase/firebase.config'
import { useAuth } from '../context/AuthContext'

const Logout = () => {

    const {currentUser} = useAuth();
    

    const auth = getAuth(ami)
    const handleLogout = () =>{
        signOut(auth)
        .then(()=>{
            alert("User signed out successfully!")
        })
        .catch((err) =>{
            console.log(err.message);
        })
    }
  return (
    <div className='flex flex-col space-y-2 justify-center items-center mt-5'>
        <p className='font-semibold text-green-500'>{currentUser?.displayName}</p>
        <button onClick={handleLogout} className='bg-red-500 font-bold hover:bg-red-600 py-1 text-xl px-4 rounded text-white '>Logout</button>
    </div>
  )
}

export default Logout;