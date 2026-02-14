import React, { useState, useRef } from 'react'
import {useGSAP} from '@gsap/react';
import gsap from 'gsap';
import 'remixicon/fonts/remixicon.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { library } from '@fortawesome/fontawesome-svg-core'
import { fas } from '@fortawesome/free-solid-svg-icons'
import LocationSearchPanel from '../components/LocationSearchPanel';

// Add this line to initialize the FontAwesome library
library.add(fas);

const Start = () => {
  const [pickup, setPickup] = useState('')
  const [destination, setDestination] = useState('')
  const [panelOpen, setPanelOpen] = useState(false)
  const panelRef = useRef(null);
  const panelCloseRef = useRef(null);

  const submitHandler = (e) => {
    e.preventDefault();
  }

  useGSAP(function(){
    if(panelOpen){
      gsap.to(panelRef.current,{
        height: '70%',
        duration: 0.5,
        ease: 'power3.inOut',
        opacity:1
      })
      gsap.to(panelCloseRef.current,{
        opacity: 1
      })
    } else {
      gsap.to(panelRef.current, {
        height: '0%',
        duration: 0.5,
        ease: 'power3.inOut',
        opacity:0
      })
      gsap.to(panelCloseRef.current,{
        opacity:0
      })
    }
  }, [panelOpen]);

  return (
    <div className='h-screen relative overflow-hidden'>
      <img src ="/uberLogo.png" className='w-16 absolute left-5 top-5'/>
      <div className='h-screen w-screen'>
        <img className='h-full w-full object-cover' src = "https://miro.medium.com/v2/resize:fit:1400/0*gwMx05pqII5hbfmX.gif"/>
      </div>

      <div className='flex flex-col justify-end h-screen absolute top-0 w-full bottom-0'>
        <div className='h-[30%] p-6 bg-white relative'>
          {/* Fixed arrow positioning */}
          <FontAwesomeIcon 
            ref={panelCloseRef}
            icon="fa-solid fa-angle-down" 
            className='text-2xl opacity-0 absolute right-6 top-6 cursor-pointer'
            onClick={() => setPanelOpen(false)}
          />
          
          <h4 className='text-2xl font-semibold'> Find a Trip</h4>
        <form onSubmit={(e) => {
          submitHandler(e)
        }} >
          <div className='line absolute h-16 w-2 top-[45%] left-10 bg-black rounded-full z-25'></div>
          
          {/* Pickup Location Input with Icon */}
          <div className='relative mt-5'>
            <FontAwesomeIcon 
              icon="fa-solid fa-circle" 
              className='absolute left-6 top-1/2 transform -translate-y-1/2 text-black text-sm z-20'
            />
            <input 
              onClick={()=> {
                setPanelOpen(true)
              }}
              value= {pickup}
              onChange = {(e) => {
                setPickup(e.target.value)
              }}
              className= 'bg-[#eee] px-12 py-2 text-base rounded-lg w-full relative z-10'
              type ="text" 
              placeholder= "Add a pick-up Location"
            />
          </div>
          
          {/* Destination Input with Icon */}
          <div className='relative mt-3'>
            <FontAwesomeIcon 
              icon="fa-solid fa-location-dot" 
              className='absolute left-6 top-1/2 transform -translate-y-1/2 text-black text-sm z-20'
            />
            <input
              onClick={()=> {
                setPanelOpen(true)
              }}
              value= {destination}
              onChange = {(e) => {
                setDestination(e.target.value)
              }} 
              className= 'bg-[#eee] px-12 py-2 text-base rounded-lg w-full relative z-10'
              type ="text" 
              placeholder= "Enter the Destination"
            />
          </div>
        </form>
        </div>
        {/* Removed h-0 class that was conflicting with GSAP */}
        <div ref={panelRef} className=' bg-white overflow-hidden' style={{height: '0%'}}>
          <LocationSearchPanel/>
        </div>
      </div>

      <div className = 'fixed w-full z-25 bottom-0 translate-y-full bg-white px-3 gap-2 flex flex-col border-t-2 py-8'>

        <h3 className= 'text-2xl font-semibold mb-5'>Choose a Vehicle</h3>

        <div className='flex p-3 w-full border-2 active:border-black rounded-xl items-center justify-between'>
          <img className='h-20 w-40' src="https://www.pngplay.com/wp-content/uploads/8/Uber-PNG-Photos.png" />
          <div className='w-1/2'>
            <h4 className='font-medium text-lg '>Uber Go <span> <i><FontAwesomeIcon icon="fa-solid fa-user" /></i></span>4</h4>
            <h5 className='font-medium text-base '>
              2 mins away  
            </h5>
            <p className='font-medium text-sm text-gray-600'>
              Affordable, compact Rides
            </p>
          </div>
          <h3 className='font-bold text-xl '>&#8377;150</h3>   
        </div>
        
        <div className='flex p-2 w-full border-2 active:border-black rounded-xl items-center justify-between'>
          <img className='h-20 w-40' src="https://i.pinimg.com/736x/93/c1/05/93c105244c0a3de81267a89cb13386f7.jpg" />
          <div className='w-1/2'>
            <h4 className='font-medium text-lg '>Uber Premiuim <span> <i><FontAwesomeIcon icon="fa-solid fa-user" /></i></span>4</h4>
            <h5 className='font-medium text-base '>
              2 mins away  
            </h5>
            <p className='font-medium text-sm text-gray-600'>
              Affordable Rides
            </p>
          </div>
          <h3 className='font-bold text-xl ml-4'>&#8377;160</h3>   
        </div>

        <div className='flex p-3 w-full border-2 active:border-black rounded-xl items-center justify-between'>
          <img className='ml-1 p-1 h-16 w-36' src="https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=552/height=368/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy8yYzdmYTE5NC1jOTU0LTQ5YjItOWM2ZC1hM2I4NjAxMzcwZjUucG5n" />
          <div className='ml-[-1] w-1/2'>
            <h4 className='font-medium text-lg '>Uber Moto <span> <i><FontAwesomeIcon icon="fa-solid fa-user" /></i></span>2</h4>
            <h5 className='font-medium text-base '>
              1 mins away  
            </h5>
            <p className='font-medium text-sm text-gray-600'>
              Affordable, motorcycle Rides
            </p>
          </div>
          <h3 className='font-bold text-xl'>&#8377;120</h3>   
        </div>
        
        <div className='flex p-2 w-full border-2 active:border-black rounded-xl items-center justify-between'>
          <img className='mr-1 h-16 w-36' src="https://cn-geo1.uber.com/image-proc/crop/resizecrop/udam/format=auto/width=552/height=368/srcb64=aHR0cHM6Ly90Yi1zdGF0aWMudWJlci5jb20vcHJvZC91ZGFtLWFzc2V0cy8xZGRiOGM1Ni0wMjA0LTRjZTQtODFjZS01NmExMWEwN2ZlOTgucG5n" />
          <div className='w-1/2'>
            <h4 className='font-medium text-lg '>Uber Auto <span> <i><FontAwesomeIcon icon="fa-solid fa-user" /></i></span>3</h4>
            <h5 className='font-medium text-base '>
              2 mins away  
            </h5>
            <p className='font-medium text-sm text-gray-600'>
              Affordable, Auto Rides
            </p>
          </div>
          <h3 className='font-bold text-xl '>&#8377;150</h3>   
        </div>


      </div>
    </div>
  )
}

export default Start
