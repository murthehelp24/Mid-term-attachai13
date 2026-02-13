import React from 'react'
import Navbar from '../components/Navbar'
import { Outlet } from 'react-router'

function MainLayout() {
  return (
    <div className='w-full h-screen bg-slate-950'>
      <Navbar/>
      <Outlet/>
    </div>
  )
}

export default MainLayout