import React, { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { Menu, X } from 'lucide-react'
import SideBar from '../components/SideBar'
import { useUser, SignIn } from '@clerk/clerk-react'

const Layout = () => {

  const navigate = useNavigate()
  const [sideBar, setSideBar] = useState(false)
  const { user } = useUser()

  return user ? (
    <div className='flex flex-col items-start justify-start h-screen'>

      <nav className='w-full px-8 min-h-14 flex items-center justify-between border-b border-gray-300'>
        <img src={assets.logo} alt="" className='cursor-pointer w-32 sm:w-44' onClick={() => navigate("/")} />

        {
          sideBar ? <X onClick={() => setSideBar(false)} className='w-6 h-6 text-gray-600 sm:hidden' />
            : <Menu className='w-6 h-6 text-gray-600 sm:hidden' onClick={() => setSideBar(true)} />
        }

      </nav>

      <div className='flex-1 w-full flex h-[calc(100vh-64px)]'>
        <SideBar sideBar={sideBar} setSideBar={setSideBar} />

        <div className='flex-1 bg-[#f4f7fB]'>
          <Outlet />
        </div>

      </div>




    </div>
  ) : <div className='flex items-center justify-center h-screen'>
    <SignIn />

  </div>
}

export default Layout