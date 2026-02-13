import React, { useState } from 'react'
import { NavLink } from 'react-router'
import { registerValidator } from '../validators/register.validator'

function Register() {
  const btnStyles = 'bg-gray-500 p-3 rounded-lg my-3 text-gray-800 '
  const hoverStyles = "transition-all duration-150 active:translate-y-1 active:shadow-inner hover:scale-110 active:scale-95 cursor-pointer"
  const headerStyles = 'text-4xl bg-stone-700 p-4 pl-6 py-3 mx-2 rounded-xl text-white'
  const flexBox = 'flex flex-col justify-center items-center h-screen'
  const formStyles = 'flex flex-col justify-center bg-gray-800 w-150 p-9 rounded-xl'


  const [formData, setFormdata] = useState({
    username: "",
    password: "",
    confirmpassword: ''
  })
  const [error, setError] = useState(null)

  const hdlChange = (e) => {
    const { name, value } = e.target
    setFormdata((prv) => ({ ...prv, [name]: value }))
  }

  const hdlSubmit = async (e) => {
    e.preventDefault()

    const result = registerValidator.safeParse(formData)
    if (!result.success) {
      const { fieldErrors } = result.error.flatten()
      setError(fieldErrors)
    }
  }

  return (
    <div>
      <p className={headerStyles}>Register Page</p>
      <div className={flexBox}>
        <form onClick={hdlSubmit} className={formStyles}>
          <h1 className='text-4xl font-bold text-white mb-4'>Register</h1>

          <input type="text"
            name='username'
            value={formData.username}
            onChange={hdlChange}
            placeholder='username'
            className={`${btnStyles} text-white`} />
          {error?.username && <p className='text-red-500'>{error.username[0]}</p>}


          <input type="text"
            name='password'
            value={formData.password}
            onChange={hdlChange}
            placeholder='password'
            className={`${btnStyles} text-white`} />
          {error?.password && <p className='text-red-500'>{error.password[0]}</p>}

          <input type="text"
            name='confirmpassword'
            value={formData.confirmpassword}
            onChange={hdlChange}
            placeholder='confirm password'
            className={`${btnStyles} text-white`} />
          {error?.confirmpassword && <p className='text-red-500'>{error.confirmpassword[0]}</p>}

          <button className={`${btnStyles} ${hoverStyles} text-md font-bold text-white`}>SIGN UP</button>
          <div className='flex justify-center'>
            <p className='text-gray-300 mx-2'>Already have an account ?</p>
            <NavLink to="login" className="text-blue-400">Login</NavLink>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Register