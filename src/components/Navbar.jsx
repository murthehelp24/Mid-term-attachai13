import React from 'react'
import { NavLink } from 'react-router'

function Navbar() {

  const btnStyles = "p-3 m-5 bg-gray-500 text-xl rounded-2xl font-bold text-white w-35 text-center"
  const hoverStyles = "transition-all duration-150 active:translate-y-1 active:shadow-inner hover:scale-110 active:scale-95 cursor-pointer"

  return (
    <div className='w-full flex justify-center gap-5 '>
      <NavLink to="/" className={`${btnStyles} ${hoverStyles}`} >Register</NavLink>
      <NavLink to="login" className={`${btnStyles} ${hoverStyles}`}  >Login</NavLink>
      <NavLink to="todo-list" className={`${btnStyles} ${hoverStyles}`}  >To Do List</NavLink>
    </div>
  )
}

export default Navbar