'use client'; 

import React from 'react'
import { useState } from "react";
import ExperienceOverview from './Experience'
import Github from './Github'

function Overview () {
  const [isActive, setActive]  = useState({
      active : true,
      content : "EconSim - Macroeconomic Simulation for Forecasting"
  })

  const allDetails = {
    "EconSim - Macroeconomic Simulation for Forecasting": {
      date: 2025,
      summary: `Building a system that combines simulation-driven reinforcement learning with time series forecasting to enable intelligent, future-aware decision-making in dynamic environments. 
      The goal is to use economic data to drive a simulated environment in which an RL agent can be trained.`,
      links: [{ name: "Code", value: "https://github.com/DavidMajomi/EconSim"}],
      engineeringAndResearch: true,
    },
    "Protein Subcellular Localization Using ML": {
      date: 2025,
      summary:
        `Built a machine learning model to predict where proteins are localized within a cell, using sequence data and some feature engineering. 
        Played around with different algorithms, cleaned up a bunch of noisy data, and ended up with something that performs well across standard metrics. 
        Super fun project blending biology and ML in a clean way.`,
      links: [{/* { name: "Code", value: "https://www.example.com"} */}],
      engineeringAndResearch: true,
    },
    "CV Saavy (AI-powered Resume Review)": {
      date: 2025,
      summary: "More details coming soon",
      links: [{/*{ name: "Very fake url" }*/}],
      engineeringAndResearch: true,
    },
    "Cplusplus sqlite3 database abstraction": {
      date: 2024,
      summary: `Built a lightweight abstraction over the sqlite3 API to streamline setup and improve reusability across multiple projects. 
                Added structured error handling to surface meaningful messages for smooth debugging.`,
      links: [{/*{ name: "Very fake url" }*/}],
      engineeringAndResearch: true,
    },
    "High Performance Loan Management System": {
      date: 2024,
      summary: `Built a hybrid loan management system using a C++ DLL with a Python socket backend for efficient server-client communication, real-time economic data integration for applicant scoring, and a local Flask web interface. 
                Also explored basic ML models for acceptance prediction with near-zero error (MSE ≈ 5e-08).`,
      links: [{/*{ name: "Very fake url" }*/}],
      engineeringAndResearch: true,
    },
    "A Short Look into Machine Learning and the Learning Problem": {
      date: 2025,
      summary: "Wrote a short overview on machine learning and the formalization of the learning problem.",
      links: [{ name: "Article", value: "https://davidmajomi.substack.com/p/a-short-look-into-machine-learning"}],
      writing: true,
    },
    "Neural Operators: Early Thoughts and Open Questions": {
      date: 2025,
      summary: "Wrote my thoughts and learnings from diving into Neural Operators",
      links: [{ name: "Article", value: "https://open.substack.com/pub/davidmajomi/p/neural-operators-early-thoughts-and?r=217jnn&utm_campaign=post&utm_medium=web&showWelcomeOnShare=true"}],
      writing: true,
    },
    "Ethical and Responsible Use of AI in Academic Study": {
      date: 2024,
      summary: "Wrote on how to navigate ethics and enhanced learning with AI while I was at the college newspaper.",
      links: [{ name: "Article", value: "https://gleaner.rutgers.edu/2024/11/27/ethical-and-responsible-use-of-ai-in-academic-study/"}],
      writing: true,
    },
    "AI in Academics: Navigating Ethics, University Policies, and Enhanced Learning": {
      date: 2025,
      summary: "More details coming soon",
      links: [{/*{ name: "demo url" }*/}],
      speaking: true,
    },
  };


  let engineeringAndResearch = {}
  let speaking = {}
  let writing = {}

  for (let key in allDetails) {
    let data = allDetails[key]
    let engineeringAndResearchSection = data.engineeringAndResearch
    let speakingSection = data.speaking
    let writingSection = data.writing
    let date = data.date
    
    if (engineeringAndResearchSection == true) {
      engineeringAndResearch[key] = date
    }

    if (writingSection == true) {
      writing[key] = date
    }

    if (speakingSection == true) {
      speaking[key] = date
    }
  }
    
  const reading = "Deep Learning for Cross-Domain Data Fusion in Urban Computing";
  const readingLink = "https://arxiv.org/pdf/2402.19348";

  const linkedInUrl = "https://www.linkedin.com/in/davidmajomi/";
  const githubUrl = "https://github.com/DavidMajomi"

  const updateContent = (key) => {
    setActive({active: true, content: key})
  }

  function Details(props) {
    let items = allDetails[props.keyStr].links

    return (
      
      <>
      <div className='p-2 mt-0'>
        <h5 className='py-2 text-start text-lg'>{props.keyStr}</h5>
        <p>{allDetails[props.keyStr].summary}</p>
        
        <div className="my-5 flex flex-row">
          {items.map(( value, index ) => (

            <div key={index} className="rounded-lg bg-blue-900 px-2 mx-2">
              <em><a href={value.value} target="_blank">{value.name}</a></em>
            </div>

          ))}
        
        </div>
      </div>
      </>
    )
  }

  function Currently() {

    return (
      <>
      <div className='w-full p-0 m-0'>
        <h4 className='text-start text-2xl'>Projects</h4>
        <h5 className='text-start text-xl '>Engineering and Research</h5>

        {Object.entries(engineeringAndResearch).map(([key, value]) => (
            <p key={key}className='flex px-2 py-1 text-sm justify-between hover:bg-blue-500 rounded-lg active:bg-blue-500 rounded-lg' onClick={() => updateContent(key)}>
                <span className='truncate'>{key}</span>
                <span className='pl-5'>{value}</span>
            </p>                        
        ))}

        <h4 className='text-start text-2xl'>Writing</h4>
        {/* <p className='px-2 hover:bg-blue-500  active:bg-blue-500 rounded-lg'>Ethical and Responsible Use of AI in Academic Study</p> */}
         {Object.entries(writing).map(([key, value]) => (
            <p  key={key}className='flex px-2 py-1 text-sm justify-between hover:bg-blue-500 rounded-lg active:bg-blue-500 rounded-lg' onClick={() => updateContent(key)}>
                <span className='truncate'>{key}</span>
                <span className='pl-5'>{value}</span>
            </p>                        
        ))}
        <h4 className='text-start text-2xl'>Speaking</h4>
        {Object.entries(speaking).map(([key, value]) => (
            <p  key={key}className='flex px-2 py-1 text-sm justify-between hover:bg-blue-500 rounded-lg active:bg-blue-500 rounded-lg' onClick={() => updateContent(key)}>
                <span className='truncate'>{key}</span>
                <span className='pl-5'>{value}</span>
            </p>                        
        ))}
      </div>
      </>
    )
  }

  return (
    <>
    <section id="overview">
    <div className="pt-16 px-2 sm:px-5 min-h-svh">
    <div className='flex flex-row flex-wrap justify-start'>
      <div className='pt-[0svh] md:mr-5 lg:w-30/100 xl:w-3/10'>
        <ExperienceOverview/>
      </div>

      <div className='flex flex-col  w-full lg:w-67/100 xl:w-68/100'>
        <div className='w-full m-0'>
          <h1 className='text-start text-2xl'>Currently</h1>

          <p>Scrolling on <em className='underline'><a href={linkedInUrl} target="_blank">Linkedin</a></em></p>
          <p>Hacking away on <em className='underline'><a href={githubUrl} target="_blank">Github</a></em></p>
          <p>Writing on ML and the Learning Problem</p>
          <p>Re-reading: <em className='underline'><a href={readingLink} target="_blank">{reading}</a></em></p>
        </div>

        <div className='h-min flex flex-row flex-wrap'>

          <div className="m-0 w-full lg:min-w-3/10 lg:w-36/100 h-min">
            <Currently/>
          </div>

          <div className='rounded-lg h-min w-full lg:ml-4 lg:w-61/100 xl:w-62/100 bg-white/5 backdrop-blur-md mt-6'> 
            <div>
              {
                isActive.active && <Details keyStr={ isActive.content }/>
              }
            </div>
          </div>
        </div>

        <div className="px-1 pt-0 mt-0">
          <h1 className='text-start text-2xl'>Coding</h1>
          <Github />
          <p>&nbsp;</p>
        </div>

      </div>
    </div>
    </div>
        

    </section>
        </>
  )
}

export default Overview