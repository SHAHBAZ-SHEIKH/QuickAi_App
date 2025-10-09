import React, { useState } from 'react'
import Markdown from 'react-markdown'

const CreationItems = ({item}) => {

    const [expands, setExpands] = useState(false)


  return (
    <div onClick={()=>setExpands(!expands)} className='p-4 max-w-5xl text-sm bg-white border border-gray-500 rounded-lg cursor-pointer '>

        <div className='flex items-center justify-between gap-4'>
            <div>
                <h2>{item.prompt}</h2>
                <p className='text-gray-500'>{item.type } - {new Date(item.created_at).toLocaleDateString()}</p>
            </div>

            <button className='bg-[#EFF6FF] border border-[#BFDBFE] text-[#1E40AF] px-4 py-1 rounded-full'>{item.type}</button>

        </div>
        {
            expands && (
                <div className='mt-4 text-gray-600'>
                    {
                        item.type === "image" ? (
                            <img src={item.content} alt="" className='mt-3 w-full max-w-md' />
                        ) : (
                            <div className='mt-3 w-full overflow-y-scroll text-sm text-slate-700'>
                                <div>
                                    <Markdown>{item.content}</Markdown>
                                    
                                </div>

                            </div>
                            
                        )
                    }
                </div>
            )
        }
    </div>
  )
}

export default CreationItems