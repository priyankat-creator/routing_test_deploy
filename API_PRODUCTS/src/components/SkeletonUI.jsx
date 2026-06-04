import React from 'react'

function SkeletonUI() {
  return (
    <div className='w-64 p-4 m-2 bg-white rounded-2xl shadow-xl' animate-pulse>
        {/* image */}
        <div className='w-full h-40 bg-gray-300 m-3 rounded-3xl'></div>

        {/* {title} */}
        <div className='w-40 h-7 bg-gray-300 m-3'>

        </div>
        {/* price */}
              <div className='w-20 h-5 bg-gray-300 m-3'>

        </div>

        {/* button */}
              <div className='w-full  h-10 bg-gray-300'>

        </div>


      
    </div>
  )
}

export default SkeletonUI
