import React, { useState } from 'react'
import { BiLeftArrowCircle, BiRightArrowCircle } from 'react-icons/bi'
import {food} from "../constansts/all"
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa'


function FoodItems() {
  const [count, setCount] = useState(0);

  const decreaseCount = () => {
    setCount((currentCount) => currentCount - 45);
  }

  const increaseCount = () => {
    setCount((currentCount) => currentCount + 45);
  }

  return (
    <div className='mx-auto mt-16 w-full max-w-7xl select-none px-4 sm:mt-20 sm:px-6'>
      {
        
      }
      <div className='flex flex-col gap-3 my-5 sm:flex-row sm:items-center sm:justify-between'>
        <div className='text-2xl font-bold sm:text-[25px]'>What's on your mind</div>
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
         food.map((item,index)=> (
          // 90% one image shift
        <div key={index} className='h-1/2 shrink-0 m-1 w-28 overflow-hidden transition-transform duration-300 select-none sm:w-36 md:w-40' style={{ transform: `translateX(-${count}px)` }}>
          <a href=''><img className='h-28 w-full select-none object-cover sm:h-32 md:h-40' src={item.image} alt="" draggable='false' /></a>
          <div className='ml-4 text-sm sm:ml-10 sm:text-base md:ml-14'>{item.name}</div>
        </div>
        )) 
        }
      </div>
    </div>
  )
}

export default FoodItems
