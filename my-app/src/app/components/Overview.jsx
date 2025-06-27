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

  const allProjectDetails = {
    "Protein Subcellular Localization Using ML" : {date: 2025, summary: "Very fake summary", links : [{name: "Very fake url"}], engineeringAndResearch: true},
    "EconSim - Macroeconomic Simulation for Forecasting" : {date: 2025, summary: "Very fake summary for", links : [{name: "Very fake url"}],engineeringAndResearch: true},
    "CV Saavy - AI-powered Resume Review" : {date: 2025, summary: "Very fake summary for", links : [{name: "Very fake url"}], engineeringAndResearch: true},
    "Cplusplus sqlite3 database abstraction" :  {date: 2025, summary: "Very fake summary for", links : [{name: "Very fake url"}], engineeringAndResearch: true},
    "High Performance Loan Management System" : {date: 2025, summary: "Very fake summary for", links : [{name: "Very fake url"}], engineeringAndResearch: true}
}

  let engineeringAndResearch = {}

  for (let key in allProjectDetails) {
    let data = allProjectDetails[key]
    let type = data.engineeringAndResearch
    let date = data.date
    
    if (type == true) {
      engineeringAndResearch[key] = date
    }

  }
              
    
    const reading = "Deep Learning for Cross-Domain Data Fusion in Urban Computing";
    const readingLink = "https://arxiv.org/pdf/2402.19348";

    const linkedInUrl = "https://www.linkedin.com/in/davidmajomi/";
    const githubUrl = "https://github.com/DavidMajomi"

    const updateContent = (key) => {
        setActive({active: true, content: key})
    }


    // Design specification fro details improvement
    // A single data structure that contains information on the following
    // 1. Project Name
    // 2. Project summary
    // 3. Year of creation
    // 4. List of links to be displayed and what they are displayed as e.g coding with a link to a github url, paper with a link to an arxiv publication or some other website
    // 5. Project type e.g writing, research, engineering 

    // Suggestion: Use a combination of classes and dicts or just use dicts
    // Could also use tuple with dict instead

    

    const allDetails = {
        "Protein Subcellular Localization Using ML" : "Used Machine Learning to classify proteins into subcellular",
    }

    function Details(props) {
      return (
        
        <>
        <div className=' p-2'>
          <h5 className='text-start text-lg'>{props.keyStr}</h5>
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
        <div className='pt-[1svh] md:mr-5 lg:w-30/100 xl:w-3/10'>
          <ExperienceOverview/>
        </div>

        <div className='flex flex-col  w-full lg:w-65/100 xl:w-68/100'>
          <div className='w-full p-0 m-0'>
            <h2 className='text-start text-2xl'>Currently</h2>

            <p>Scrolling on <em className='underline'><a href={linkedInUrl} target="_blank">Linkedin</a></em></p>
            <p>Hacking away on <em className='underline'><a href={githubUrl} target="_blank">Github</a></em></p>
            <p>Writing on ML and the Learning Problem</p>
            <p>Re-reading: <em className='underline'><a href={readingLink} target="_blank">{reading}</a></em></p>
          </div>

          <div className='m-0 h-min flex flex-row flex-wrap'>

            <div className="p-0 m-0 w-full lg:min-w-3/10 lg:w-36/100 h-min">
              <Currently/>
            </div>

            <div className='rounded-lg h-min w-full lg:ml-3 lg:w-62/100 xl:w-62/100 bg-white/30 backdrop-blur-md mt-12'> 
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