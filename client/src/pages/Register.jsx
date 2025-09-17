import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { UserContext } from '../context/User.context'
import { useContext } from 'react'


const Register = ({onLogin}) => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('user')
  const { registerUser } = useContext(UserContext);

  const navigate = useNavigate()

const handleSubmit = async (e) => {
  e.preventDefault();

  const userData = { name, email, password, role };
  console.log("Submitting:", userData);

  await registerUser(userData, onLogin, navigate);
};

  return (
    <section className="bg-[url('https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/hero/gridBackground.png')] w-full fixed bg-cover bg-center text-sm pb-44">
    <div className="flex items-center justify-center h-screen">
      <form 
        className="max-w-96 w-full text-center border border-gray-300/60 rounded-2xl px-8 bg-white"
        onSubmit={handleSubmit}
      >
        <h1 className="text-gray-900 text-3xl mt-10 font-medium">Register</h1>
        <p className="text-gray-500 text-sm mt-2">Please sign in to continue</p>

        {/* Name */}
        <div className="flex items-center w-full mt-10 border border-gray-300/80 h-12 rounded-full pl-5 gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5"
               stroke="currentColor" className="w-5 h-5 text-gray-500">
            <path strokeLinecap="round" strokeLinejoin="round" 
                  d="M15.75 7.5a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.25a8.25 8.25 0 1115 0v.75H4.5v-.75z" />
          </svg>
          <input 
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="bg-transparent text-gray-500 outline-none text-sm w-full h-full"
            required
          />
        </div>

        {/* Email */}
        <div className="flex items-center w-full mt-5 border border-gray-300/80 h-12 rounded-full pl-6 gap-2">
          <svg width="16" height="11" viewBox="0 0 16 11" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" clipRule="evenodd" 
                  d="M0 .55.571 0H15.43l.57.55v9.9l-.571.55H.57L0 10.45zm1.143 1.138V9.9h13.714V1.69l-6.503 4.8h-.697zM13.749 1.1H2.25L8 5.356z" 
                  fill="#6B7280"/>
          </svg>
          <input 
            type="email"
            placeholder="Email id"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-transparent text-gray-500 outline-none text-sm w-full h-full"
            required
          />
        </div>

        {/* Password */}
        <div className="flex items-center mt-4 w-full border border-gray-300/80 h-12 rounded-full pl-6 gap-2">
          <svg width="13" height="17" viewBox="0 0 13 17" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M13 8.5c0-.938-.729-1.7-1.625-1.7h-.812V4.25C10.563 1.907 8.74 0 6.5 0S2.438 1.907 2.438 4.25V6.8h-.813C.729 6.8 0 7.562 0 8.5v6.8c0 .938.729 1.7 1.625 1.7h9.75c.896 0 1.625-.762 1.625-1.7zM4.063 4.25c0-1.406 1.093-2.55 2.437-2.55s2.438 1.144 2.438 2.55V6.8H4.061z" fill="#6B7280"/>
          </svg>
          <input 
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-transparent text-gray-500 outline-none text-sm w-full h-full"
            required
          />
        </div>

        {/* Role */}
        <div className="flex ml-5 items-center gap-6 mt-5 mb-5">
          <label className="flex items-center gap-2 cursor-pointer">
            <input 
              type="radio" 
              name="role" 
              value="user" 
              checked={role === 'user'} 
              onChange={(e) => setRole(e.target.value)} 
              className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
            />
            <span className="text-gray-700 text-sm">User</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input 
              type="radio" 
              name="role" 
              value="admin" 
              checked={role === 'admin'} 
              onChange={(e) => setRole(e.target.value)} 
              className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
            />
            <span className="text-gray-700 text-sm">Admin</span>
          </label>
        </div>

        {/* Button */}
        <button 
          type="submit" 
          className="mt-2 w-full h-11 rounded-full text-white bg-indigo-500 hover:opacity-90 transition-opacity"
          onClick={handleSubmit}
        >
          Register
        </button>

        <p className="text-gray-500 text-sm mt-3 mb-11 cursor-pointer">
          Already have an account?{" "}
          <span className="text-indigo-500" onClick={() => navigate('/login')}>Login</span>
        </p>
      </form>
    </div>
    </section>
  )
}

export default Register
