import React from 'react'
import gsap from 'gsap'
import { ScrollTrigger, SplitText } from "gsap/all"  // Corrected import
gsap.registerPlugin(ScrollTrigger, SplitText)  // Corrected method name

const FirstPage = () => {
  return (
    <div className='flex-center h-[100vh]'>
        <h1 className='text-3xl text-indigo-800 text-center'>Hello Gsap!</h1>
    </div>
  )
}

export default FirstPage