import React, { useState } from 'react'
import { Brics } from "../constansts/all"
import { BiDownArrow } from 'react-icons/bi'

function Footer_Brics() {
  const [expandedSections, setExpandedSections] = useState([])

  const Expanded_val = (index) => {
    setExpandedSections((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index]
    )
  }

  return (
    <div className='mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8'>
      {Brics.map((items, index) => {
        const isExpanded = expandedSections.includes(index)
        const visibleCityCount = Math.min(7, items.cities.length)
        const citiesToRender = isExpanded ? items.cities : items.cities.slice(0, visibleCityCount)

        return (
          <div key={index} className='mb-10'>
            <div className='mb-4 text-2xl font-bold text-black sm:text-3xl'>
              {items.title}
            </div>
            <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
              {citiesToRender.map((city, cityIndex) => (
                <a
                  key={cityIndex}
                  href='#'
                  onClick={(event) => event.preventDefault()}
                  className='flex min-h-12 items-center justify-center rounded-[10px] border-2 border-gray-900 px-4 py-3 text-center text-gray-800 transition-colors hover:border-orange-500 hover:text-orange-600'
                >
                  {items.des} {city}
                </a>
              ))}
              {items.cities.length > visibleCityCount && (
                <button className='flex h-12 w-full items-center justify-center rounded-[10px] border-2 border-gray-900 px-4 text-orange-600 sm:w-60' onClick={() => Expanded_val(index)}>
                  {isExpanded ? 'Show Less' : `Show More (+${items.cities.length - visibleCityCount})`}
                  <BiDownArrow className='ml-2 mt-1' />
                </button>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default Footer_Brics