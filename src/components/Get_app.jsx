import React from 'react'
import Footer from "../assets/Footer.png"

function Get_app() {
  return (
    <div className='mx-auto my-16 flex w-full justify-center px-4 sm:my-20 sm:px-6'>
      <div className='h-fit w-full max-w-5xl'>
        <img className='h-auto w-full' src={Footer} alt="" />
        </div>
    </div>
  )
}

export default Get_app