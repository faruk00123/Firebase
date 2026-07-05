import { getAuth, updatePassword } from 'firebase/auth';
import React, { useState } from 'react'
import { FaEyeSlash } from 'react-icons/fa';
import { FaEye } from "react-icons/fa6";
import ami from '../firebase/firebase.config';
import { useNavigate } from 'react-router';

const UpdatePassword = () => {
  const [message, setMessage] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPasswordOne, setShowPasswordOne] = useState(false);
  const [showPasswordTow, setShowPasswordTow] = useState(false);

  const auth = getAuth(ami)
  console.log(auth);
  const navigate = useNavigate();

  const passwordchangehandler = async (e)=>{
    e.preventDefault();
                                                                
    if(newPassword !== confirmPassword){
      setMessage("Password do not match.");
      return;
    }

    if(newPassword.length < 6){
      setMessage(`Password must be at least 6 characters long.! ${newPassword.length}`)
      return;  
    }

    const user = auth.currentUser;
    console.log(user);
    if(user){
       await updatePassword(user, newPassword)
        .then(() => {
          alert("Password updated successfully!");
          navigate("/")
        }).catch((err)=>{
          console.log(err);
          setMessage("Failed to update password. Please try again later.");
        })
    }else{
      setMessage("No authenticated user found.");
      alert("Please Login");
      navigate('/login');
    }
    
  }
  return (
    <div className='flex flex-col justify-center items-center h-screen bg-gray-200'>
      <div className='bg-white p-4 rounded shadow-md space-y-4'>
        <h1 className='text-3xl font-bold px-6 pb-7'>Update Password</h1>
        {
          message && <p className={`-mt-4 text-center grid ${message.includes("successfully")? "text-green-600":"text-red-600"}`}>{message}</p>
        }

        <form onSubmit={passwordchangehandler} className='space-y-1'>
          <div className='relative'>
            <label className='block text-gray-600 text-xl font-semibold'>New Password:</label>
          <input value={newPassword} onChange={(e) => setNewPassword(e.target.value)} type={showPasswordOne ? "text" : "password"} className='w-full py-2 px-3 focus:outline-none border border-green-600 rounded' id='password' name='password' placeholder='Enter New Password'/>
          
          <div onClick={() => setShowPasswordOne(!showPasswordOne)} className='absolute bottom-4 right-0 pr-3 cursor-pointer flex items-center'>
            {
              showPasswordOne ? <FaEyeSlash className='text-gray-600'/> : <FaEye className='text-gray-600'/>
            }
          </div>
          </div>


          <div className='relative'>
            <label className='block text-gray-600 text-xl font-semibold'>Confirm Password:</label>
          <input value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} type={showPasswordTow ? "text" : "password"} className='w-full py-2 px-3 focus:outline-none border border-green-600 rounded' id='Confirmpassword' name='Confirmpassword' placeholder='Confirm New Password'/>
          
          <div onClick={() => setShowPasswordTow(!showPasswordTow)} className='absolute bottom-4 right-0 pr-3 cursor-pointer flex items-center'>
            {
              showPasswordTow ? <FaEyeSlash className='text-gray-600'/> : <FaEye className='text-gray-600'/>
            }
          </div>
          </div>

          <button type='submit' className='bg-blue-500 w-full text-center py-2 rounded mt-2 text-xl font-semibold hover:bg-blue-600 text-white'>Update Password</button>
        </form>
      </div>
    </div>
  )
}

export default UpdatePassword