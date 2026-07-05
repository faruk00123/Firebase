import { getAuth, sendSignInLinkToEmail } from 'firebase/auth';
import React, { useState } from 'react'
import { useNavigate } from 'react-router';
import ami from '../firebase/firebase.config';

const SendSignlnLink = () => {
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('')
    
    const oldPage = useNavigate('')
    const auth = getAuth(ami)
    const actionCodeSettings = {
       url: 'http://localhost:5173/finish-signup',
       handleCodeInApp: true,
    }

    const linkSignInHendler = async (a)=> {
        a.preventDefault();
        try {
          if(!email){
            setMessage("Please type your email address");
          }
          await sendSignInLinkToEmail(auth, email, actionCodeSettings)
          window.localStorage.setItem("emailForSignIn" , email)
          setMessage("Sign-In link sent successfully to your email address. please check your inbox")
        } catch (error) {
          console.log(error.message);
        }

    }
  return (
    <div className='flex items-center justify-center min-h-screen bg-gray-100'>
      <div className='bg-white w-full max-w-md p-8 space-y-6 shadow-md rounded-lg'>
        <h2 className='text-2xl font-bold text-center text-gray-700'>Sign In witg Email Link</h2>
        {
            message && <p className={`py-4 text-sm ${message.includes('successfully')? 'text-green-600' : 'text-red-600'}`}>{message}</p>
        }

        <form className='space-y-1' onSubmit={linkSignInHendler}>
          <label className='block font-semibold text-gray-700 text-xl'>Email Address</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} className='p-2 w-full border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-transparent' type="email" id='email' name='email' placeholder='Enter your email'/>
          <button type='submit' className='cursor-pointer py-2 -mb-4 mt-4 w-full rounded bg-blue-500 hover:bg-blue-600 text-white font-semibold'>Send Sign-In Link</button>
        </form>
      </div>
    </div>
  )
}

export default SendSignlnLink