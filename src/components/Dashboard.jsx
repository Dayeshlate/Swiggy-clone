import React from "react";
import { features } from "../constansts/all";
import veggiesImage from "../assets/Veggies_new.png";
import sushiImage from "../assets/Sushi_replace.avif"
import icon from "../assets/logo.png"
import { FaLocationDot } from "react-icons/fa6";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { BiRightArrowCircle } from "react-icons/bi";



function Dashboard() {
  return (
    <div>
      <div className="relative min-h-screen w-full overflow-hidden bg-orange-500 px-4 py-4 sm:px-6 lg:px-10">
        {/* leftSide image */}
        <img className="absolute left-0 top-1/2 hidden h-96 -translate-y-1/2 lg:block xl:h-140" src={veggiesImage} alt="Veggies" />

        {/* rightSide image */}
        <img className="absolute right-0 top-1/2 hidden h-96 -translate-y-1/2 lg:block xl:h-140" src={sushiImage} alt="" />
        {/* navbar */}
        <nav className="mx-auto flex w-full max-w-7xl flex-nowrap items-center gap-3 overflow-x-auto border-white text-white sm:justify-between sm:overflow-visible">
          <div className="flex shrink-0 w-auto justify-center sm:justify-start">
            <img className="h-14 sm:h-16" src={icon} alt="" />
          </div>
          <a href="" className="hidden h-12 w-fit bg-transparent mt-5 font-medium sm:block">
            Swiggy Corporate
          </a>
          <a href="" className="hidden h-12 w-fit mt-5 font-medium sm:block">Partner with us</a>
          <a href="" className="flex h-12 w-fit items-center rounded-2xl border-2 border-white bg-transparent px-4 font-medium sm:px-6">
            Get the app
          </a>
          <a href="" className="flex h-12 w-fit items-center rounded-2xl bg-black px-5 font-medium">
            Sign in
          </a>
        </nav>

        {/* midDiv */}
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center py-10 text-center sm:py-16 lg:py-20">
          <div className="flex flex-col items-center font-extrabold text-gray-100">
            <p className="m-2 max-w-3xl text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              Order food & Groceries. Discover
            </p>
            <p className="m-2 mb-8 max-w-3xl text-3xl leading-tight sm:text-4xl lg:text-5xl">
              best restarunt Swiggy it!
            </p>
          </div>
          <div className="flex w-full max-w-3xl flex-col gap-3 sm:flex-row">
            {/* location bar */}
            <div className="flex h-12 w-full items-center rounded-[10px] border bg-white px-3 font-semibold text-gray-600 sm:flex-1">
              <FaLocationDot className="mr-3 shrink-0 h-5 w-5"/>
              <input className="w-full bg-transparent outline-none" type="text" placeholder="Enter your delivery location" />
            </div>
            
            {/* search bar */}
            <div className="flex h-12 w-full items-center rounded-[10px] border bg-white px-3 font-semibold text-gray-600 sm:flex-1">
              <input className="w-full bg-transparent outline-none" type="text" placeholder="Search for restaurant, item or more" />
              <FaMagnifyingGlass className="ml-3 shrink-0"/>
            </div>
          </div>
        </div>

        {/* Cards */}
        <div className="mx-auto flex w-full max-w-7xl flex-col items-stretch justify-center gap-4 pb-8 sm:flex-row sm:flex-wrap sm:gap-6 lg:gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="relative flex w-full max-w-md flex-col overflow-hidden rounded-3xl bg-white p-4 sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)]"
            >
              <h3 className="text-2xl font-extrabold text-zinc-800">{item.mainHeading}</h3>
              <h5 className="text-zinc-600 font-bold">{item.secondaryHeading}</h5>
              <h6 className=" text-orange-600 mt-3 font-bold">{item.offerHeading}</h6>
              <a href=""><BiRightArrowCircle className="mt-10 size-10 rounded-full border-none bg-orange-500 text-white"/></a>
              <img className="absolute bottom-0 right-0 h-20 w-20 sm:h-24 sm:w-24" src={item.image} alt="" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
