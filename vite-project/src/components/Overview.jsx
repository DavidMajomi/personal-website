import React from 'react'
import ExperienceOverview from './Experience'
import Github from './Github'

function Overview () {

    function Currently() {
        const engineeringAndResearch = {"Protein Subcellular Localization Using ML" : 2025,
                                        "CV Saavy - AI-powered Resume Review" : 2024,
                                        "Cplusplus sqlite3 database abstraction" : 2024,
                                        "EconSim - Macroeconomic Simulation for Forecasting" : 2025,
                                        "High Performance Loan Management System" : 2024
        }

        return (
            <>
                <div>
                    <h4 className='text-start text-4xl sm:text-[1.2em]'>Currently</h4>
                    <p>Linkedin</p>
                    <p>Reviewing </p>
                    <p>&nbsp;</p>
                    <h4 className='text-start text-4xl sm:text-[1.2em]'>Projects</h4>
                    <h5 className='text-start text-4xl sm:text-[1.2em]'>Engineering and Research</h5>
                    <p className='indent-3 hover:bg-blue-500 rounded-lg'></p>

                    {Object.entries(engineeringAndResearch).map(([key, value]) => (
                        <p key={key}className='flex justify-between indent-3 hover:bg-blue-500 rounded-lg'>
                            <span>{key}</span>
                            <span>{value}</span>
                        </p>                        
                    ))}
                    <p>&nbsp;</p>
                    <h4 className='text-start text-4xl sm:text-[1.2em]'>Writing</h4>
                    <p className='indent-5 hover:bg-blue-500 rounded-lg'>Ethical and Responsible Use of AI in Academic Study</p>
                    <p>&nbsp;</p>
                    <p>&nbsp;</p>
                    <p>&nbsp;</p>
                    <p>&nbsp;</p>
                </div>
            </>
        )
    }

    return (
        <>
            <div className="pt-20 px-2 sm:px-10 md:px-20 min-h-dvh items-center">
                    <div className='md:flex p-2 justify-center'>
                        <div className='pt-[1dvh] mr-45 w-65'>
                            <ExperienceOverview/>
                        </div>

                        {/* <div className="flex mx-5 bg-white/30 rounded-xl shadow-xl backdrop-blur-none flex-1 md:w-1/2 px-2 sm:px-10 md:px-20 pt-[1vh] sm:pt-[1vh]"> */}
                        <div className="flex mx-5 flex-1 md:w-1/2 px-2 sm:px-10 md:px-20 pt-[1dvh] sm:pt-[1dvh]">
                            <div>
                                <Currently/>
                                <h4>Coding</h4>
                                <Github />
                            </div>
                            {/* <ExperienceOverview/> */}
                        </div>
                    </div>

            </div>
        </>
    )
}

export default Overview