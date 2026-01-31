import React from 'react'
import { features } from '../constants'
const FeatureSection = () => {
  return (
    
     <div className="relative mt-20 border-b border-neutral-800 ">
         {/* min-h-[800px] */}
         <div className="text-center">
            <spam className="bg-neutral-900 text-orange-500 rounded-full h-6 text-sm font-medium py-1 px-2">
                FEATURE
            </spam>
            <h2 className="text-3xl lg:text-6xl mt-10 lg:mt-20">
                Easy build 
                <span className='bg-[linear-gradient(to_right,var(--color-orange-500),var(--color-red-800))] text-transparent bg-clip-text'>{"  "}your code</span>
            </h2>
         </div>
         <div className="flex flex-wrap mt-10 lg:mt-30">
            {features.map((feature,index) => (
                <div key={index} className='w-full m:w-1/2 lg:w-1/3'>
                    <div className='flex'>
                        <div className="flex mx-6 h-10 w-10 p-2 bg-neutral-900 text-orange-700 justify-center rounded-full items-center">
                            {feature.icon}
                        </div>
                                                <div>
                            <h5 className='mt-1 mb-6 text-xl'>{feature.text} </h5>
                            <p className='text-neutral-700 text-md mb-20 p-2'> {feature.description} </p>
                     </div>
                 </div>
            </div>
            ))}
         </div>
     </div>
    
  )
}

export default FeatureSection
