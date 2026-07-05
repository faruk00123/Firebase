import {FacebookAuthProvider, getAuth, GithubAuthProvider, GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router';
import ami from '../firebase/firebase.config';
import { FaFacebook, FaGithub, FaGoogle } from "react-icons/fa";

const Login = () => {
   const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const updatepage = useNavigate();


  
  const [passerror, setPassError] = useState('');
  const [emerror, setEmError] = useState('')
  // console.log("email:" , email);
  // console.log("Password:" , password);
  const auth = getAuth(ami);
  // console.log("Auth:", auth);

  

  const handleLogin = (e) =>{
    e.preventDefault();

    signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      const user = userCredential.user;

      alert("Login successful!")  
      setPassError("")
      setEmError("")
      setEmail("")
      setPassword("")
      updatepage("/")

      // console.log("User signd: ",user);
    })
    .catch((err) => {
      const errcode = err.code;
      const errMessage = err.message;
      setPassError("Invalid user password! Please try agine!")
      setEmError("Invalid user email! Please try agine!")
    })
  }


  
  // google login

   const googleHandler = () =>{
    const google = new GoogleAuthProvider();
    signInWithPopup(auth, google)
  .then((result) => {
    updatepage("/")
    console.log(result.user);
  }).catch((error) => {
    console.log("google error samthink", error);
  });
   }



   // facebook login

   const facebookHandler = () =>{
     const facebook = new FacebookAuthProvider();
     signInWithPopup(auth, facebook)
  .then((result) => {
    updatepage("/")
    const user = result.user;
    console.log(user);
  })
  .catch((error) => {
    console.log("Facebook error", error);
  });
  }



  // github login

  const githubHandler = () => {
    const github = new GithubAuthProvider();
    signInWithPopup(auth, github)
  .then((result) => {
    const user = result.user;
    updatepage("/")
    console.log("result" + user);
  }).catch((error) => {
    console.log("github error" + error);
  });
  }

  
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white w-full max-w-md space-y-6 shadow-md rounded p-2">
        <h2 className="text-3xl font-bold text-center m-7 text-gray-800">
          Please Login
        </h2>
        <form onSubmit={handleLogin}>
          <div className="flex flex-col pt-5 px-5">
            <label className="text-2xl">Email: </label>
            <input placeholder="Enter Your Email" value={email} onChange={(res) => setEmail(res.target.value)} className="py-2 mb-5 text-lg focus:ring-2 pl-2 focus:ring-blue-400 border focus:border-transparent border-gray-300 rounded focus:outline-none" type="email" id="email" name="email"/>
             {
              emerror && <p className='text-red-500 italic -mt-4 mb-3 text-sm'>{emerror}</p>
             }
            <label className="text-2xl">Password: </label>
            <input placeholder="Enter Your Password" value={password} onChange={(res) => setPassword(res.target.value)} className="py-2 text-lg focus:ring-2 pl-2 focus:ring-blue-400 border focus:border-transparent border-gray-300 rounded focus:outline-none" type="password" id="password" name="password"/>
            {
              passerror && <p className='text-red-500 italic pt-1 text-sm'>{passerror}</p>
            }
            <button type="submit" className="bg-blue-500 py-2 rounded mt-4 hover:bg-blue-600 text-xl text-white font-bold cursor-pointer">Sign Up</button>
          
          </div>
        
        </form>



        {/* social login */}

        <div className='space-y-5'>
          <h3 className='text-center text-lg text-gray-600'>Or login with</h3>

          <div className='flex justify-center space-x-5'>
            <button onClick={googleHandler} className='flex space-x-2 items-center cursor-pointer bg-pink-500 hover:bg-pink-600 py-2 px-3 rounded text-white'><FaGoogle/><span>Google</span></button>

            <button onClick={facebookHandler} className='flex space-x-2 items-center cursor-pointer bg-blue-500 hover:bg-blue-600 py-2 px-3 rounded text-white'><FaFacebook /><span>Facebook</span></button>

            <button onClick={githubHandler} className='flex space-x-2 items-center cursor-pointer bg-green-500 hover:bg-green-600 py-2 px-3 rounded text-white'><FaGithub /><span>GitHub</span></button>
          </div>
        </div>
        



        <p className="text-center mb-2 text-gray-700 text-lg">Do not have an account? Please <Link className="hover:underline transition-all duration-100 text-pink-600" to="/register">Sing Up</Link></p>
      </div>
      
    </div>
  )
}

export default Login