import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { fas } from '@fortawesome/free-solid-svg-icons'

const LocationSearchPanel = () => {
  return (
    <div className='overflow-y-scroll h-full flex flex-col gap-2 p-4'>
      <div className='flex gap-4 border-2 p-3 border-gray-50 rounded-xl active:border-black  itmes-center justify-start'>
        <h2 className='bg-[#eee] h-10 w-12 flex items-center rounded-full justify-center ml-5 my-5 '><FontAwesomeIcon icon="fa-solid fa-location-dot " /></h2>
        <h4 className='text-xl font-medium pt-4'>24B, Near Kapoor's cafe, Sheryians Coding School, Bhopal</h4>
      </div>

      <div className='flex gap-4 border-2 p-3 border-gray-50 active:border-black rounded-xl itmes-center justify-start'>
        <h2 className='bg-[#eee] h-10 w-12 flex items-center rounded-full justify-center ml-5 my-5 '><FontAwesomeIcon icon="fa-solid fa-location-dot " /></h2>
        <h4 className='text-xl font-medium pt-4'>24B, Near Kapoor's cafe, Sheryians Coding School, Bhopal</h4>
      </div>
      
      <div className='flex gap-4 border-2 p-3 border-gray-50 active:border-black rounded-xl itmes-center justify-start'>
        <h2 className='bg-[#eee] h-10 w-12 rounded-full flex items-center justify-center ml-5 my-5 '><FontAwesomeIcon icon="fa-solid fa-location-dot " /></h2>
        <h4 className='text-xl font-medium pt-4'>24B, Near Kapoor's cafe, Sheryians Coding School, Bhopal</h4>
      </div>

      <div className='flex gap-4 border-2 p-3 border-gray-50 active:border-black rounded-xl itmes-center justify-start'>
        <h2 className='bg-[#eee] rounded-full h-10 w-12 flex items-center justify-center ml-5 my-5 '><FontAwesomeIcon icon="fa-solid fa-location-dot " /></h2>
        <h4 className='text-xl font-medium pt-4'>24B, Near Kapoor's cafe, Sheryians Coding School, Bhopal</h4>
      </div>

      <div className='flex gap-4 border-2 p-3 border-gray-50 active:border-black rounded-xl itmes-center justify-start'>
        <h2 className='bg-[#eee] h-10 w-12 flex items-center rounded-full justify-center ml-5 my-5 '><FontAwesomeIcon icon="fa-solid fa-location-dot " /></h2>
        <h4 className='text-xl font-medium pt-4'>24B, Near Kapoor's cafe, Sheryians Coding School, Bhopal</h4>
      </div>

    </div>
  )
}

export default LocationSearchPanel
