import { useClerk } from '@clerk/clerk-react'
import React, { useEffect, useState } from 'react'
import { dummyPublishedCreationData } from '../assets/assets'
import { Heart } from 'lucide-react'


const Community = () => {

  const [creations, setCreations] =useState([])
  const {user} = useClerk()

  const fetchCreations = async()=>{
    setCreations(dummyPublishedCreationData)
  }

  useEffect(()=>{

    if(user){
      fetchCreations()
    }

  },[user])

  return (
    <div className='flex-1 h-full flex flex-col gap-4 p-6'>
      Creations
       <div className='bg-white w-full h-full rounded-xl overflow-y-scroll'>

        {
          creations.map((creations,index)=>(
            console.log(creations),
            <div key={index} className='relative group inline-block pl-3 pt-3 w-full sm:max-w-1/2 lg:max-w-1/3'>
            
            <img src={creations.content} alt="" className='w-full h-full object-cover rounded-lg' />

            <div className='absolute bottom-0 left- right-0 top-0 flex items-end justify-end p-4 group-hover:justify-between p-3 group-hover:bg-gradient-to-b from-transparent to-black/80 text-white rounded-lg '>
              <p className='text-sm hidden group-hover:block'>{creations.prompt}</p>
              <div className='flex gap-1 items-center'>
                <p>{creations.likes.length}</p>
                {/* <Heart  className={`min-w-5 h-5 hover:scale-110 cursor-pointer ${creations?.likes?.include(user?.id) ? 'fill-red-500 text-red-600' : 'text-white'}`}/> */}
              </div>
            </div>

            </div>
            
          ))
        }

       </div>
        
    </div>
  )
}

export default Community