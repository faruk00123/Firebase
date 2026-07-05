import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router';

const UpdateProfile = () => {
    const {currentUser, updateUserProfile} = useAuth();

    const [name, setName] = useState("")
    const [photoURL, setPhotoURL] = useState("")

    const [successMessage, setSuccessMessage] = useState("")
    const [errorsMessage, setErrorMessage] = useState("")

    const homePage = useNavigate("")
    
    const updeteProfile = async (e) =>{
       e.preventDefault();
       

       try {
        await updateUserProfile({
          displayName: name || currentUser.displayName,
          photoURL: photoURL || currentUser.photoURL,
        });
        alert("Profile updated successfully!")
        setSuccessMessage("Profile updated successfully!");
        setErrorMessage("")
        setName("")
        setPhotoURL("")
        homePage("/")
       } catch (error) {
         setErrorMessage("Failed to update profile")
         setErrorMessage("")
       }
    }
  return (
    <div>
        <div className='space-y-2 m-12 p-4 w-sm shadow-md rounded-md'>
            <h1 className='text-center font-bold text-3xl pb-4'>Update Your Profile</h1>
            <p>Current Display Name: <span>{currentUser?.displayName || "User name not define"}</span></p>
            <p>Current Photo URL: </p>
            {
            currentUser?.photoURL ? (<img src={currentUser?.photoURL} alt='No Img'/>) : (<img src='https://randomuser.me/api/portraits/men/85.jpg' alt='Publoc Img'/>)
            }
         <span className=''></span>
          {/* update profile form */}
          <form onSubmit={updeteProfile} className='space-y-4 border-t-2 mt-6'>
            <h1 className='text-center mt-2 font-bold text-2xl'>Edit Profile</h1>
            <div className='space-y-2'>
                <label className='block'>New Display Name:</label>
                <input value={name} onChange={(e) => setName(e.target.value)} className='focus:outline-none border border-green-600 py-1 px-2' type="text" id='name' name='name' placeholder='Set New Name'/>
            </div>

            <div className='space-y-2'>
                <label className='block'>New Photo URL:</label>
                <input value={photoURL} onChange={(e) => setPhotoURL(e.target.value)} className='focus:outline-none border border-green-600 py-1 px-2' type="text" id='Photo' name='Photo' placeholder='Set photoURL'/>
            </div>
            <button type='submit' className='bg-blue-500 hover:bg-blue-600 p-2 rounded ml-8 text-white text-lg'>Update Profile</button>
            
            {
              successMessage && <p className='p-3 text-sm text-center text-green-500'>{successMessage}!</p>
            }

            {
              errorsMessage && <p className='p-3 text-sm text-center text-red-500'>{errorsMessage}</p>
            }
          </form>
        </div>
    </div>
  )
}

export default UpdateProfile