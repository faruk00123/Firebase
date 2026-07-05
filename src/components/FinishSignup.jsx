import { getAuth, isSignInWithEmailLink, signInWithEmailLink } from 'firebase/auth'
import React, { useEffect, useState } from 'react'
import ami from '../firebase/firebase.config'
import { useNavigate } from 'react-router'

const FinishSignup = () => {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const auth = getAuth(ami)


  const navigate = useNavigate()

  useEffect(()=> {
    if(!isSignInWithEmailLink(auth, window.location.href)){
      setMessage("Invalid or expired sign-In link!")
      return;
    }
  }, [auth])

  const handleCompleteSignIn = async (e) => {
    e.preventDefault();
    const storedEmail = window.localStorage.getItem('emailForSignIn');
    const emailToUse = email || storedEmail;

    if(!emailToUse){
      setMessage("No email found!")
      return;
    }

    try {
      const result = await signInWithEmailLink(auth, email, window.location.href)
      setMessage("Sign in successfully")
      window.localStorage.removeItem("emailForSignIn")
      navigate("/dashboard")
    } catch (error) {
      console.log(error.message);
      setMessage("Faind to email link.")
    }
  }
  return (
     <div className='flex items-center justify-center min-h-screen bg-gray-100'>
      <div className='bg-white w-full max-w-md p-8 space-y-6 shadow-md rounded-lg'>
        <h2 className='text-2xl font-bold text-center text-gray-700'>Complet Your Sign-In</h2>
        {
            message && <p className={`py-4 text-sm ${message.includes('successfully')? 'text-green-600' : 'text-red-600'}`}>{message}</p>
        }

        <form className='space-y-1' onSubmit={handleCompleteSignIn}>
          <label className='block font-semibold text-gray-700 text-xl'>Email Address</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} className='p-2 w-full border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-transparent' type="email" id='email' name='email' placeholder='Enter your email'/>
          <button type='submit' className='cursor-pointer py-2 -mb-4 mt-4 w-full rounded bg-blue-500 hover:bg-blue-600 text-white font-semibold'>Complete Sign-In</button>
        </form>
      </div>
    </div> 
  )
}

export default FinishSignup