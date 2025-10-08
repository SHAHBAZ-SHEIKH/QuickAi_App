import { useClerk } from '@clerk/clerk-react'
import { Eraser, FileText, Hash, House, Image, Scissors, SquarePen, Users } from 'lucide-react'
import React from 'react'
import { NavLink } from 'react-router-dom'


const navItems = [
    {to:"/ai",label:"Dashboard",Icon:House},
    {to:"/ai/write-article",label:"write-article",Icon:SquarePen},
    {to:"/ai/blog-titles",label:"Blog Titles",Icon:Hash},
    {to:"/ai/generate-images",label:"Generate Images",Icon:Image},
    {to:"/ai/remove-background",label:"Remove Background",Icon:Eraser},
    {to:"/ai/remove-object",label:"Remove Object",Icon:Scissors},
    {to:"/ai/review-resume",label:"Review Resume",Icon:FileText},
    {to:"/ai/community",label:"Community",Icon:Users},
]
const SideBar = ({SideBar,setSideBar}) => {

    const {user} = useClerk()
    const {signOut,openUserProfile} = useClerk()


  return (
    <div className={`w-60 bg-white border-r border-gray-200 flex flex-col  justify-between  items-center max-sm:absolute top-14 bottem-0 ${SideBar ? 'translate-x-0' : 'max-sm:transalte-x-full'} transition-all duration-300 ease-in-out `}>

        <div className='my-7 w-full'>
            <img src={user?.imageUrl} alt="" className='w-13 rounded-full mx-auto' />
            <h1 className='mt-1 text-center'>{user?.fullName}</h1>

            <div>
                {
                    navItems.map(({to,label,Icon})=>(
                        <NavLink key={to} to={to} end={to==="/ai"} className={({isActive})=>`flex items-center gap-3 px-3.5 py-2.5 text-gray-600 hover:bg-gray-100 ${isActive ? 'bg-gradient-to-r from-[#3C81F6] to-[#9234EA] text-white' : ''} `} onClick={()=>setSideBar(false)}>
                            {({isActive})=>(
                                <>
                                <Icon className={`w-5 h-5 ${isActive ? 'text-white' : ""}` } />
                                {label}
                                </>
                            )}

                        </NavLink>
                    ))
                }
            </div>
        </div>

    </div>
  )
}

export default SideBar