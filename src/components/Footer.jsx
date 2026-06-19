import React from 'react'
import Footer_logo from "../assets/Footer_logo.png"
import {Footer_items} from '../constansts/all'
import { FaLinkedin } from 'react-icons/fa6';
import { FaFacebook, FaInstagram, FaPinterest, FaTwitter } from 'react-icons/fa';
import AppStore from "../assets/AppStore.png"


function Footer() {
  return (
    <div className='w-full bg-gray-200'>
    <div className='mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-5 lg:px-8'>
      <div>
        <img className='h-20 w-36 object-contain' src={Footer_logo} alt='Swiggy' />
        <div className='mt-3 text-sm text-gray-600'>2025 Swiggy Limited</div>
      </div>
      <div>
        <div className='text-gray-950 font-medium'>Company</div>
        {Footer_items[0].Company.map((item,index)=>(
          <a key={index} href='#' onClick={(event) => event.preventDefault()} className='m-1 block text-gray-700 hover:text-orange-600'>
            {item}
          </a>
        ))}
      </div>
      <div>
        <div className='text-gray-950 font-medium'>Contact us</div>
        {Footer_items[0].Contact_us.map((item,index)=>(
          <a key={index} href='#' onClick={(event) => event.preventDefault()} className='m-1 block text-gray-700 hover:text-orange-600'>
            {item}
          </a>
        ))}
        <div className='mt-6 text-gray-950 font-medium'>Legal</div>
        {Footer_items[0].Legal.map((item,index)=>(
          <a key={index} href='#' onClick={(event) => event.preventDefault()} className='m-1 block text-gray-700 hover:text-orange-600'>
            {item}
          </a>
        ))}                 
      </div>
      <div>
        <div className='text-gray-950 font-medium'>Available in:</div>
        {Footer_items[0].Available_in.map((item,index)=>(
          <a key={index} href='#' onClick={(event) => event.preventDefault()} className='m-1 block text-gray-700 hover:text-orange-600'>
            {item}
          </a>
        ))}
      </div>
      <div>
        <div className='text-gray-950 font-medium'>Life at Swiggy</div>       
        {Footer_items[0].Life_at_Swiggy.map((item,index)=>(
          <a key={index} href='#' onClick={(event) => event.preventDefault()} className='m-1 block text-gray-700 hover:text-orange-600'>
            {item}
          </a>
        ))}
        <div className='mt-8 text-gray-950 font-medium'>Social Links</div>
        <div className='mt-2 flex flex-wrap gap-3 text-2xl text-gray-700'>
          <a href='#' onClick={(event) => event.preventDefault()} aria-label='LinkedIn' className='hover:text-orange-600'><FaLinkedin /></a>
          <a href='#' onClick={(event) => event.preventDefault()} aria-label='Instagram' className='hover:text-orange-600'><FaInstagram /></a>
          <a href='#' onClick={(event) => event.preventDefault()} aria-label='Facebook' className='hover:text-orange-600'><FaFacebook /></a>
          <a href='#' onClick={(event) => event.preventDefault()} aria-label='Pinterest' className='hover:text-orange-600'><FaPinterest /></a>
          <a href='#' onClick={(event) => event.preventDefault()} aria-label='Twitter' className='hover:text-orange-600'><FaTwitter /></a>
        </div>
      </div>
    </div>
    <div className='border-t-2 border-gray-400 px-4 py-6'>
      <div className='mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center font-medium text-xl sm:flex-row sm:text-2xl'>
      <div>For better experience, download the Swiggy app now</div>
      <a href='#' onClick={(event) => event.preventDefault()} className='shrink-0'>
        <img className='h-16 sm:h-20' src={AppStore} alt='Download the Swiggy app' />
      </a>
      </div>
    </div>
    </div>
  )
}
 
export default Footer