import React, { useState } from 'react'
import { useUserData } from '../context/UserContext';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';

const Signup = () => {
  const apiUrl = import.meta.env.VITE_USER_SERVER;
    const [email, setEmail] = useState("");
        const [name, setName] = useState("");
        const [password, setPassword] = useState("");
          const navigate = useNavigate();
        
        async function submitHandler(e: React.FormEvent<HTMLFormElement>) {

            e.preventDefault();
            if(!email || !password || !name){
                toast.error("Please fill all the fields");
                return;
            }
            try {
                const {data} = await axios.post(`${apiUrl}/api/v1/user/register`,{
                    name, email, password
                } );
                toast.success("Registration Successful");
                localStorage.setItem("token", data.token);
                navigate("/login");

            } catch (error) {
                const err = error as any;
                console.log(err.response?.data?.message || err.message);
                toast.error(err.response?.data?.message || err.message);
            }
        }
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <div className="md:w-1/2 w-full h-64 md:h-auto">
        <img
          src="https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=900&q=80"
          alt="Spotify music hero"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="md:w-1/2 w-full flex items-center justify-center bg-black text-white px-6 py-12">
        <div className="w-full max-w-sm">
          <h1 className="text-3xl font-bold mb-6 text-center">Welcome To Spotify</h1>
          <form className="space-y-5" onSubmit={submitHandler}>
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-1">
                Name
              </label>
              <input
                id="name"
                type="name"
                value={name}
                onChange={(e)=>setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-4 py-2 rounded-md bg-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-1">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-2 rounded-md bg-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium mb-1">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e)=> setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-2 rounded-md bg-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2 bg-green-500 hover:bg-green-600 rounded-md font-semibold transition-all"
            >Signup</button>
          </form>

          <p className="text-center text-sm text-gray-400 mt-5">
            Already have an account?{" "}
            <Link to='/login' className="text-green-400 hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Signup