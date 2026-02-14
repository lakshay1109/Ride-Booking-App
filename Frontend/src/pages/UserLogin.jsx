import React, { useState ,useContext } from 'react'
import { Link , useNavigate } from 'react-router-dom'
import { UserDataContext } from '../context/UserContext'
import axios from 'axios'


const UserLogin = () => {

  const [email,setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [userData, setUserData] = useState({})

  const {user,setUser} = useContext(UserDataContext)

  const navigate = useNavigate()


  // const submitHandler = async (e)=> {
  //   e.preventDefault();
  //   const userData = ({
  //     email: email,
  //     password: password,
  //   });

  //   const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/users/login`,userData)

  //   if (response.status === 200) {
  //     const data = response.data
  //     setUser(data.user)
  //     localStorage.setItem('token', data.token)
  //     navigate('/home')
  //   }

  //   setEmail('');
  //   setPassword('');
  // }

  const submitHandler = async (e) => {
  e.preventDefault();

  const userData = ({
      email: email,
       password: password,
    });

  try {
    const response = await axios.post(
      `${import.meta.env.VITE_BASE_URL}/users/login`,
      userData
    );

    if (response.status === 200) {
      const data = response.data;
      console.log(data);
      setUser(data.user);
      localStorage.setItem("token", data.token);
      navigate("/home");
    }

    setEmail("");
    setPassword("");
  } catch (err) {
    console.error("Login failed:", err.response?.data || err.message);
    alert(err.response?.data?.message || "Invalid credentials");
  }
};

  return (
    <div className='h-screen p-7 flex flex-col justify-between'>
      <div>
        <img className='w-24 mx-auto mb-7' src="/uberLogo.png"></img>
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

          <h3 className='text-xl font-medium mb-2'> Enter Password</h3>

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

          <p className='text-center'> New Here? <Link to='/signup' className='text-blue-600'>Create new Account</Link></p>

        </form>
      </div>
      

      <div>
          <Link
            to='/captain-login'
            className='bg-[#10b461] flex items-center justify-center text-white font-semibold mb-5 rounded-lg px-4 py-2 w-full text-lg placeholder:text-base'
          >Sign in as Captain</Link>
      </div>

    </div>
  )
}

export default UserLogin
