import React, { useState } from 'react'
import { BiLeftArrowCircle, BiRightArrowCircle } from 'react-icons/bi'
import {hotels} from "../constansts/all"
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa'


function Hotels() {
  const [count, setCount] = useState(0);

  const decreaseCount = () => {
    setCount((currentCount) => currentCount - 45);
  }

  const increaseCount = () => {
    setCount((currentCount) => currentCount + 45);
  }

  return (
    <div className='mx-auto mt-16 w-full max-w-7xl select-none px-4 sm:mt-20 sm:px-6'>
      <div className='flex flex-col gap-3 my-5 sm:flex-row sm:items-center sm:justify-between'>
        <div className='text-2xl font-bold sm:text-[25px]'>Discover best restaurants on Dineout</div>
        <div className='flex'>
          <div className='cursor-pointer flex justify-center items-center w-7.5 bg-gray-300 rounded-full mx-2 select-none'>
            <FaArrowLeft onClick={decreaseCount}/>
          </div>
          <div className='cursor-pointer flex justify-center items-center w-7.5 bg-gray-300 rounded-full mx-2 select-none'>
            <FaArrowRight onClick={increaseCount}/>
          </div>
        </div>
      </div>
      <div className='flex overflow-hidden'>
        {
         hotels.map((item,index)=> (
          // 90% one image shift
        <a
          key={index}
          href='#'
          onClick={(event) => event.preventDefault()}
          className='h-1/2 shrink-0 m-3 w-72 overflow-hidden rounded-2xl transition-transform duration-300 select-none sm:m-4 sm:w-80'
          style={{ transform: `translateX(-${count}px)` }}
        >
          <div className='relative flex'>
            <img className='z-0 h-44 w-full select-none rounded-t-2xl object-cover sm:h-50' src={item.image} alt={item.name} draggable='false' />
            <div className='absolute inset-0 z-10 bg-linear-to-b to-gray-900 from-70% '></div>
            <div className='absolute bottom-3 left-3 z-30 w-full text-lg font-extrabold text-white sm:text-[20px]'>{item.name}</div>
          </div>
          <div className='rounded-b-2xl border border-t-0 border-gray-200 bg-white p-3'>
            <div className='flex gap-3 text-sm sm:text-base'>
                <div>{item.des}</div>
                <div className='ml-auto'>{item.value}</div>
            </div>
            <div className='flex gap-3 text-sm text-gray-600 sm:text-base'>
                <div>{item.location}</div>
                <div className='ml-auto '>{item.Distance}</div>
            </div>
          </div>
        </a>
        )) 
        }
      </div>
    </div>
  )
}

export default Hotels;