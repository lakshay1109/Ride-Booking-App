import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { CaptainDataContext } from '../context/CaptainContext'
const CaptainLogin = () => {

  const [email,setEmail] = useState('')
  const [password, setPassword] = useState('')
  
  const {captain,setCaptain}= React.useContext(CaptainDataContext)
  const navigate = useNavigate();

  
  const submitHandler = async(e)=> {
      e.preventDefault(); 
      const captain = {
        email: email,
        password: password,
        
      };

      const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/captains/login`, captain)

      if (response.status === 200){
        const data =  response.data

        setCaptain(data.captain)
        localStorage.setItems('token',data.token)
        navigate('/captain-home')
      }
      setEmail('');
      setPassword('');
      
  }

  return (
    <div className='h-screen p-7 flex flex-col justify-between'>
      <div>
        <img className='w-24 mx-auto mb-7' src="/uberDriverLogo.png"></img>
        <form onSubmit={(e) => {
          submitHandler(e)
        }}>
          <h3 className='text-xl  font-medium mb-2'> What's your Email </h3>

          <input 
          required 
          value = {email}
          onChange = {(e) => {
            setEmail(e.target.value);
          }}
          className='bg-[#eeeeee] mb-7 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
          type='email' 
          placeholder='email@example.com'/>

          {/* <h3 className='text-xl  font-medium mb-2'> What's your Contact Number </h3>

          <input 
          required 
          value = {Contact}
          onChange = {(e) => {
            setContact(e.target.value);
          }}
          className='bg-[#eeeeee] mb-7 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
          type='email' 
          placeholder='+91 1234567XXX'/>

          <h3 className='text-xl font-medium mb-2'> Enter Password</h3> */}

          <input 
          required 
          value = {password}
          onChange = {(e) => {
            setPassword(e.target.value);
          }}
          className='bg-[#eeeeee] mb-7 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
          type='password' 
          placeholder='password'/>

          <button
          className='bg-[#111] text-white font-semibold mb-7 rounded px-4 py-2 w-full'
          >Login</button>

          <p className='text-center'> Join a fleet? <Link to = '/captain-signup'className='text-blue-600'>Register as a Captain</Link></p>

        </form>
      </div>
      

      <div>
          <Link
            to='/login'
            className='bg-[#8b9610] flex items-center justify-center text-white font-semibold mb-5 rounded-lg px-4 py-2 w-full text-lg placeholder:text-base'
          >Sign in as User</Link>
      </div>

    </div>
  )
}

export default CaptainLogin
