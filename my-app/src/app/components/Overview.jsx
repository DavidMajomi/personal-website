'use client'; 

import React from 'react'
import ExperienceOverview from './Experience'
import Github from './Github'

function Overview () {

    function Currently() {
        const engineeringAndResearch = {"Protein Subcellular Localization Using ML" : 2025,
                                        "EconSim - Macroeconomic Simulation for Forecasting" : 2025,
                                        "CV Saavy - AI-powered Resume Review" : 2024,
                                        "Cplusplus sqlite3 database abstraction" : 2024,
                                        "High Performance Loan Management System" : 2024
        }
        
        const reading = "Deep Learning for Cross-Domain Data Fusion in Urban Computing";
        const readingLink = "https://arxiv.org/pdf/2402.19348";

        const linkedInUrl = "https://www.linkedin.com/in/davidmajomi/";
        const githubUrl = "https://github.com/DavidMajomi"

        const shoot = (a) => {
            // alert(a);
        }

        return (
            <>
                <div className='w-full lg:w-1/2'>
                    <h2 className='text-start text-2xl'>Currently</h2>

                    <p>Scrolling on <em className='underline'><a href={linkedInUrl} target="_blank">Linkedin</a></em></p>
                    <p>Hacking away on <em className='underline'><a href={githubUrl} target="_blank">Github</a></em></p>
                    <p>Reviewing: <em className='underline'><a href={readingLink} target="_blank">{reading}</a></em></p>
                    <p>&nbsp;</p>
                    
                    <h4 className='text-start text-2xl'>Projects</h4>
                    <h5 className='text-start text-xl '>Engineering and Research</h5>

                    {Object.entries(engineeringAndResearch).map(([key, value]) => (
                        <p  key={key}className='flex px-2 py-1 text-sm justify-between hover:bg-blue-500 rounded-lg active:bg-blue-500 rounded-lg' onClick={() => shoot("Goal!")}>
                            <span>{key}</span>
                            <span>{value}</span>
                        </p>                        
                    ))}
                    <p>&nbsp;</p>
                    <h4 className='text-start text-2xl'>Writing</h4>
                    <p className='px-2 hover:bg-blue-500 rounded-lg active:bg-blue-500 rounded-lg'>Ethical and Responsible Use of AI in Academic Study</p>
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
            <div className="pt-20 px-2 sm:px-5  min-h-svh items-center">
                    <div className='lg:flex p-2 justify-center'>
                        {/* bg-red-500  */}
                        <div className='pt-[1svh] mr-0 md:mr-0 w-full lg:w-1/5'>
                            <ExperienceOverview/>
                        </div>

                        {/* <div className="flex mx-5 bg-white/30 rounded-xl shadow-xl backdrop-blur-none flex-1 md:w-1/2 px-2 sm:px-10 md:px-20 pt-[1vh] sm:pt-[1vh]"> */}
                        {/* bg-red-300 */}
                        <div className=" mx-0 lg:flex-1 lg:w-1/2 px-0 lg:px-20 pt-[1svh] sm:pt-[1svh]">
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