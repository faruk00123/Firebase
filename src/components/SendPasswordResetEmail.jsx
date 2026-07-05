import { getAuth, sendPasswordResetEmail } from 'firebase/auth';
import React, { useState } from 'react'
import ami from '../firebase/firebase.config';
import { useNavigate } from 'react-router';

const SendPasswordResetEmail = () => {

  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const auth = getAuth(ami)
  const navigat = useNavigate()
  
  const resetEmailHandle = async (e)=> {
    e.preventDefault();
    if(!email){
      setMessage("Please enter your email address type. try agine!")
      setIsSuccess(false)
      return;
    }
    if(email){
      await sendPasswordResetEmail(auth, email)
      .then(() => {
        setMessage("Password reset email sent! check your inbox.")
        setIsSuccess(true)
        alert("Password reset email sent! check your inbox.")
        setEmail("")
        setTimeout(()=>{
          navigat('/')
        },10000)
      })
      .catch((error) => {
        const errorMessage = error.message;
        console.log(errorMessage);
      });
    }
  }
  return (
    <div className='flex items-center justify-center min-h-screen bg-gray-100'>
      <div className='bg-white w-full max-w-md p-8 space-y-6 shadow-md rounded-lg'>
        <h2 className='text-2xl font-bold text-center text-gray-700'>Reset Your Password</h2>
        {
          message && <p className={`p-2 text-center ${isSuccess ? "text-green-600 bg-green-100" : "text-red-600 bg-red-100"}`}>{message}</p>
        }

        <form className='space-y-1' onSubmit={resetEmailHandle}>
          <label className='block font-semibold text-gray-700 text-xl'>Email Address</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} className='p-2 w-full border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-transparent' type="email" id='email' name='email' placeholder='Enter your email'/>
          <button type='submit' className='py-2 -mb-4 mt-4 w-full rounded bg-blue-500 hover:bg-blue-600 text-white font-semibold'>Send Reset Email</button>
        </form>
      </div>
    </div>
  )
}

export default SendPasswordResetEmail