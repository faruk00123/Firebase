import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  getAuth,
  createUserWithEmailAndPassword,
  sendEmailVerification,
} from "firebase/auth";
import ami from "../firebase/firebase.config";
import { FaFacebook, FaGithub, FaGoogle } from "react-icons/fa";

const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");

  // console.log("email:" , email);
  // console.log("Password:" , password);
  const auth = getAuth(ami);
  // console.log("Auth:", auth);

  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;

        sendEmailVerification(user)
          .then(() => {
            setMessage(
              "Registration successful! A varification email has been sent to your email address"
            );
            console.log("Varification email has been sent", user.email);
          })
          .catch(error => console.log("error email", error.message));




        // optional for navigating to login page
        setTimeout(() => {
          alert("Register successful!");
          navigate("/login");
        }, 15000);

        // console.log("User signd: ",user);
      })
      .catch((err) => {
        const errcode = err.code;
        const errMessage = err.message;
      });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white w-full max-w-md space-y-6 shadow-md rounded p-2">
        <h2 className="text-3xl font-bold text-center m-7 text-gray-800">
          Please Register
        </h2>
        {message && <p>{message}</p>}
        <form onSubmit={handleRegister}>
          <div className="flex flex-col pt-5 px-5">
            <label className="text-2xl">Email: </label>
            <input
              placeholder="Enter Your Email"
              value={email}
              onChange={(res) => setEmail(res.target.value)}
              className="py-2 mb-5 text-lg focus:ring-2 pl-2 focus:ring-blue-400 border focus:border-transparent border-gray-300 rounded focus:outline-none"
              type="email"
              id="email"
              name="email"
            />

            <label className="text-2xl">Password: </label>
            <input
              minLength={6}
              placeholder="Enter Your Password"
              value={password}
              onChange={(res) => setPassword(res.target.value)}
              className="py-2 text-lg focus:ring-2 pl-2 focus:ring-blue-400 border focus:border-transparent border-gray-300 rounded focus:outline-none"
              type="password"
              id="password"
              name="password"
            />

            <button
              type="submit"
              className="bg-blue-500 py-2 rounded mt-4 hover:bg-blue-600 text-xl text-white font-bold cursor-pointer"
            >
              Sign Up
            </button>
          </div>
        </form>

        <div className="space-y-5">
          <h3 className="text-center text-lg text-gray-600">Or signup with</h3>

          <div className="flex justify-center space-x-5">
            <button className="flex space-x-2 items-center cursor-pointer bg-pink-500 hover:bg-pink-600 py-2 px-3 rounded text-white">
              <FaGoogle />
              <span>Google</span>
            </button>

            <button className="flex space-x-2 items-center cursor-pointer bg-blue-500 hover:bg-blue-600 py-2 px-3 rounded text-white">
              <FaFacebook />
              <span>Facebook</span>
            </button>

            <button className="flex space-x-2 items-center cursor-pointer bg-green-500 hover:bg-green-600 py-2 px-3 rounded text-white">
              <FaGithub />
              <span>GitHub</span>
            </button>
          </div>
        </div>

        <p className="text-center mb-2 text-gray-700 text-lg">
          Already have an account? Please{" "}
          <Link
            className="hover:underline transition-all duration-100 text-pink-600"
            to="/login"
          >
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
