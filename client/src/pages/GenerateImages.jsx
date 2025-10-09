import { Image, Sparkles, Hash } from 'lucide-react'
import React, { useState } from 'react'

const GenerateImages = () => {

  const ImageStyle = ["Realistic", "Ghibli Style", "Anime Style", "Cartoon Style", "Fantasy Style", "3D style", "Pixel Art Style", "Isometric Style"]

  const [selectedStyle, setselectedStyle] = useState('Realistic')
  const [input, setInput] = useState('')
  const [publish, setPublish] = useState(false)

  const onSubmitHandler = async (e) => {
    e.preventDefault()

  }


  return (
    <div className='h-full overflow-y-scroll p-6 flex items-start flex-wrap gap-4 text-slate-700'>
      {/* Left Col */}

      <form onSubmit={onSubmitHandler} className='w-full max-w-lg p-4 bg-white rounded-lg border border-gray-200'>
        <div className='flex items-center gap-3 '>
          <Sparkles className='w-6 text-[#00AD25]' />
          <h1 className='text-xl font-semibold'>AI Image Generator</h1>
        </div>

        <p className='mt-6 text-sm font-medium'>Describe Your Image</p>
        <textarea onChange={(e) => setInput(e.target.value)} vvalue={input} rows={4} type="text" className='w-full p-2 px-3 mt-2 outline-none text-sm rounded-md border border-gray-300' placeholder='Describe what you want to see in your Image' required />

        <p className='mt-4 text-sm font-medium'>Style</p>

        <div className='mt-3 flex gap-3 flex-wrap sm:max-w-9/11'>
          {
            ImageStyle.map((item, index) => (
              <span onClick={() => setselectedStyle(item)} className={`text-xs px-4 py-1 border rounded-full cursor-pointer ${selectedStyle == item ? 'bg-green-50 text-green-700' : 'text-gray-500 border-gray-300'}`} key={index}>{item}</span>
            ))
          }
        </div>
        {/* <div className='my-6 flex items-center gap-2'>
          <label className='relative cursor-pointer'>
            <input type="checkbox" onChange={(e) => setPublish(e.target.value)} checked={publish} className='sr-only-peer' />
            <div className='w-9 h-5 bg-slate-300 rounded-full peer-checked:bg-green-500 transition'>
              <span className='absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition peer-checked:translate-x-4 '>

              </span>

            </div>

          </label>
          <p className='text-sm'>Make this Image public</p>

        </div> */}

    
        <button className='w-full mt-6 bg-gradient-to-r from-[#00AD25] to-[#04FF50] text-white px-4 py-2 rounded-md flex items-center justify-center gap-2 cursor-pointer'>
          <Image className='w-5' />
          Generate Image
        </button>



      </form>

      {/* Right Col */}

      <div className='w-full max-w-lg p-4 bg-white rounded-lg border border-gray-200 min-h-96 flex flex-col  '>
        <div className='flex items-center gap-3 '>
          <Image className='w-5 h-5 text-[#8E37EB]' />
          <h1 className='text-xl font-semibold'>Generated Images</h1>

        </div>

        <div className='flex flex-1 items-center justify-center'>
          <div className='text-sm flex flex-col items-center gap-5 text-gray-400'>
            <Image className='w-9 h-9 ' />
            <p>Enter a Topic and Click "Generate Image" to get Started</p>

          </div>

        </div>

      </div>

    </div>
  )
}

export default GenerateImages