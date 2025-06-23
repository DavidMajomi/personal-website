'use client'; 

import React from 'react'
import { useState } from "react";
import ExperienceOverview from './Experience'
import Github from './Github'

function Overview () {
    const [isActive, setActive]  = useState({
        active : false,
        content : ""
    })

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

    const updateContent = (key) => {
        setActive({active: true, content: key})
    }

    const allDetails = {
        "Protein Subcellular Localization Using ML" : "Many Details\Many Details\nMany Details\nMany Details\nMany Details\n"
    }

    function Details(props) {
      return (
        
        <>
        <div className='p-0 m-0'>
          <h1>Details</h1>
          <h2>{props.keyStr}</h2>
          <p>{allDetails[props.keyStr]}</p>
          <p>{allDetails[props.keyStr]}</p>
          <p>{allDetails[props.keyStr]}</p>
          <p>{allDetails[props.keyStr]}</p>
        </div>
        </>
      )
    }

    function Currently() {

        return (
            <>
            <div className='w-full p-0 m-o'>
                <h4 className='text-start text-2xl'>Projects</h4>
                <h5 className='text-start text-xl '>Engineering and Research</h5>

                {Object.entries(engineeringAndResearch).map(([key, value]) => (
                    <p  key={key}className='flex px-2 py-1 text-sm justify-between hover:bg-blue-500 rounded-lg active:bg-blue-500 rounded-lg' onClick={() => updateContent(key)}>
                        <span>{key}</span>
                        <span>{value}</span>
                    </p>                        
                ))}
                <p>&nbsp;</p>
                <h4 className='text-start text-2xl'>Writing</h4>
                <p className='px-2 hover:bg-blue-500  active:bg-blue-500 rounded-lg'>Ethical and Responsible Use of AI in Academic Study</p>
            </div>
            </>
        )
    }

    return (
      <>
        <div className="pt-15 px-2 sm:px-5 min-h-svh">
        <div className='flex flex-row flex-wrap justify-start'>
          <div className='pt-[1svh] md:mr-5 lg:min-w-20 lg:w-30/100 xl:w-3/10'>
            <ExperienceOverview/>
          </div>

          <div className='l-3 flex flex-col  w-full lg:w-65/100 xl:w-68/100'>
            <div className='w-full p-0 m-0'>
              <h2 className='text-start text-2xl'>Currently</h2>

              <p>Scrolling on <em className='underline'><a href={linkedInUrl} target="_blank">Linkedin</a></em></p>
              <p>Hacking away on <em className='underline'><a href={githubUrl} target="_blank">Github</a></em></p>
              <p>Reviewing: <em className='underline'><a href={readingLink} target="_blank">{reading}</a></em></p>
            </div>

            <div className='m-0 h-min flex flex-row flex-wrap'>

              <div className="p-0 m-0 w-full lg:min-w-3/10 lg:w-36/100 h-min">
                <Currently/>
              </div>

              <div className='rounded-lg h-min w-full ml-3 lg:w-60/100'> 
                <div>
                  {
                    isActive.active && <Details keyStr={ isActive.content }/>
                  }
                </div>
              </div>
            </div>

            <div className="px-0 py-5">
              <p>&nbsp;</p>
              <h2 className='text-start text-2xl'>Coding</h2>
              <Github />
            </div>

          </div>
        </div>
        </div>
      </>
    )
}

export default Overview