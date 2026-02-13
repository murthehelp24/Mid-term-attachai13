import axios from 'axios'
import React, { useState } from 'react'
import userUserStore from '../stores/userStore'
import { useNavigate } from 'react-router'
import { toast } from 'react-toastify'

function Login() {

  const btnStyles = 'bg-gray-500 p-3 rounded-lg my-3 text-gray-800 '
  const hoverStyles = "transition-all duration-150 active:translate-y-1 active:shadow-inner hover:scale-110 active:scale-95 cursor-pointer"
  const headerStyles = 'text-4xl bg-stone-700 p-4 pl-6 py-3 mx-2 rounded-xl text-white'
  const flexBox = 'flex flex-col justify-center items-center h-screen'
  const formStyles = 'flex flex-col justify-center bg-gray-800 w-150 p-9 rounded-xl'




  const [formLogin, setFormLogin] = useState({
    username: "",
    password: "",
  })

  const navigate = useNavigate()

  const setUser = userUserStore((state) => state.setUser)
  const setToken = userUserStore((state) => state.setToken)

  const hdlChange = (e) => {
    const { name, value } = e.target
    setFormLogin((prv) => ({ ...prv, [name]: value }))
  }

  const hdlSubmit = async (e) => {
    e.preventDefault()
    const res = await axios.post("https://drive-accessible-pictures-send.trycloudflare.com/auth/login/", formLogin)
    // console.log(res.data.user.token)
    toast.success('เข้าสู่ระบบสำเร็จ')

    const { username, password, token } = res.data.user
    setUser({ username, password, })
    setToken(token),
      // console.log(token)
      navigate('/todo-list')
  }


  return (
    <div>
      <p className={headerStyles}>Login Page</p>
      <div className={flexBox}>
        <form onSubmit={hdlSubmit}
          className={formStyles}>
          <h1 className='text-4xl font-bold text-white mb-4'>Welcome</h1>

          <input type="text"
            placeholder='username'
            name='username'
            value={formLogin.username}
            onChange={hdlChange}
            className={`${btnStyles} text-white`} />

          <input type="text"
            placeholder='password'
            name='password'
            value={formLogin.password}
            onChange={hdlChange}
            className={`${btnStyles} text-white`} />

          <button className={`${btnStyles} ${hoverStyles} text-md font-bold text-white`}>LOGIN</button>
        </form>
      </div>

    </div>
  )
}

export default Login