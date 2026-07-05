import React, { useState } from 'react'
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import ami from '../firebase/firebase.config';
import { Link } from 'react-router';

const UserAcces = () => {
    const [user, setUser] = useState(null)
    const auth = getAuth(ami);
    console.log(user);
 
    onAuthStateChanged(auth, (myuser) => {
  if (myuser) {
    console.log(myuser);
    setUser(myuser)
  
  }
});

  return (
    <div className='flex justify-center py-10 font-bold text-pink-600'>
        {
            user ? <p className='text-lg'>Welcome! <span className='text-md text-pink-600'>{user.email}</span></p> : <p></p>
        }
    </div>
  )
}

export default UserAcces