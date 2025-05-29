import React from 'react'
import ExperienceOverview from './Experience'
import Github from './Github'

function Overview () {

    function Currently() {
        return (
            <>
                <div>
                    <h3 className='text-start text-4xl sm:text-[1.2em]'>Currently</h3>
                    <li>Reading</li>
                    <li>Reading</li>
                    <li>Reading</li>
                    <li>Reading</li>
                    <li>Reading</li>
                    <li>Reading</li>
                    <h4 className='text-start text-4xl sm:text-[1.2em]'>Projects</h4>
                    <h5 className='text-start text-4xl sm:text-[1.2em]'>Engineering</h5>
                    <li>Reading</li>
                    <li>High Performance Loan Management System</li>
                    <li>Reading</li>
                    <li>Reading</li>
                    <h4 className='text-start text-4xl sm:text-[1.2em]'>Research</h4>
                    <p className='hover:bg-blue-500 rounded-lg'>EconSim - Macroeconomic Simulation for Forecasting</p>
                    <p>Reading</p>
                    <p>Reading</p>
                    <p>Reading</p>
                    <p>Reading</p>
                    <p>Reading</p>
                    <p>Reading</p>
                    
                </div>
            
            
            </>
        )
    }

    return (
        <>
            <div className="px-2 sm:px-10 md:px-20 min-h-dvh items-center">
                {/* <h1 className='text-4xl sm:text-[3.2em]'>Overview</h1> */}
                    {/* <div className='bg-blue-500 md:flex md:min-h-[75vh] px-2 sm:px-10 py-10 md:px-20 pt-[1vh] sm:pt-[2vh]'> */}
                    <div className='md:flex p-2 justify-center'>

                        {/* <div className="opacity-20 flex-1 md:w-1/3 bg-red-500 px-2 sm:px-10 md:px-20 pt-[1vh] sm:pt-[2vh]"> */}
                        <div className='pt-[1vh]'>
                            <ExperienceOverview/>
                        </div>

                        <div className="flex mx-5 bg-white/30 rounded-xl shadow-xl backdrop-blur-none flex-1 md:w-1/2 px-2 sm:px-10 md:px-20 pt-[1vh] sm:pt-[1vh]">
                            <div>
                                <Currently/>
                                <Github />
                            </div>
                            <ExperienceOverview/>
                            


                        </div>

                    </div>

            </div>
        </>
    )
}

export default Overview