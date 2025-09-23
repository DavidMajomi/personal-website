'use client'; 

import React from 'react'
import { useState, useEffect, useRef } from "react";
import ExperienceOverview from './Experience'
import Github from './Github'

function Overview () {
  const [isActive, setActive]  = useState({
      active : true,
      content : "EconSim - Macroeconomic Simulation for Forecasting"
  })
  const [isDesktop, setIsDesktop] = useState(false)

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
    setActive((prev) => {
      if (prev.content === key) {
        // Toggle open/close when clicking the same item
        return { active: !prev.active, content: key };
      }
      return { active: true, content: key };
    })
  }

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 1024px)'); // Tailwind 'lg'
    const handler = (e) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    if (mq.addEventListener) {
      mq.addEventListener('change', handler);
      return () => mq.removeEventListener('change', handler);
    } else {
      // Safari fallback
      mq.addListener(handler);
      return () => mq.removeListener(handler);
    }
  }, [])

  function Details(props) {
    let items = allDetails[props.keyStr].links

    return (
      
      <>
      <div className='p-2 mt-0'>
        <h5 className='py-2 text-start text-lg'>{props.keyStr}</h5>
        <p>{allDetails[props.keyStr].summary}</p>
        
        <div className="my-5 flex flex-row">
          {items.map(( value, index ) => (

            <div key={index} className="rounded-lg bg-indigo-900 px-2 mx-2">
              <em><a href={value.value} target="_blank">{value.name}</a></em>
            </div>

          ))}
        
        </div>
      </div>
      </>
    )
  }

  function Chevron({ open }) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden="true"
        className={`h-4 w-4 transform transition-transform duration-200 ${open ? 'rotate-90' : 'rotate-0'}`}
      >
        <path
          fillRule="evenodd"
          d="M7.293 14.707a1 1 0 010-1.414L9.586 11 7.293 8.707a1 1 0 111.414-1.414l3 3a1 1 0 010 1.414l-3 3a1 1 0 01-1.414 0z"
          clipRule="evenodd"
        />
      </svg>
    );
  }

  // Generate a stable, DOM-safe id from a string
  const toId = (str) =>
    'section-' + String(str).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  // Smooth expanding/collapsing container used for inline details and side panel
  function Collapsible({ open, children, id }) {
    const ref = useRef(null);
    const [maxHeight, setMaxHeight] = useState('0px');
    const [opacity, setOpacity] = useState(0);

    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      if (open) {
        const h = el.scrollHeight;
        setMaxHeight(h + 'px');
        requestAnimationFrame(() => setOpacity(1));
      } else {
        setOpacity(0);
        setMaxHeight('0px');
      }
    }, [open, children]);

    return (
      <div
        id={id}
        ref={ref}
        aria-hidden={!open}
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{ maxHeight, opacity }}
      >
        {children}
      </div>
    );
  }

  function Currently() {

    return (
      <>
      <div className='w-full p-0 m-0'>
        <h4 className='text-start text-2xl'>Projects</h4>
        <h5 className='text-start text-xl '>Engineering and Research</h5>

        {Object.entries(engineeringAndResearch).map(([key, value]) => (
            <div key={key} className='w-full'>
              <button
                type='button'
                aria-expanded={isActive.content === key && isActive.active}
                aria-controls={toId(key)}
                onClick={() => updateContent(key)}
                className={`flex w-full items-center justify-between px-2 py-2 text-left text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400/60 hover:bg-indigo-500 focus:bg-indigo-500 transition-colors ${isActive.content === key && isActive.active ? 'bg-indigo-600' : ''}`}
              >
                <span className='flex min-w-0 items-center gap-2'>
                  <Chevron open={isActive.content === key && isActive.active} />
                  <span className='truncate'>{key}</span>
                </span>
                <span className='pl-5 shrink-0'>{value}</span>
              </button>
              <Collapsible open={!isDesktop && isActive.content === key && isActive.active} id={toId(key)}>
                <div className='mt-2 rounded-lg bg-white/5 backdrop-blur-md'>
                  <Details keyStr={key} />
                </div>
              </Collapsible>
            </div>
        ))}

        <h4 className='text-start text-2xl'>Writing</h4>
         {Object.entries(writing).map(([key, value]) => (
            <div key={key} className='w-full'>
              <button
                type='button'
                aria-expanded={isActive.content === key && isActive.active}
                aria-controls={toId(key)}
                onClick={() => updateContent(key)}
                className={`flex w-full items-center justify-between px-2 py-2 text-left text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400/60 hover:bg-indigo-500 focus:bg-indigo-500 transition-colors ${isActive.content === key && isActive.active ? 'bg-indigo-600' : ''}`}
              >
                <span className='flex min-w-0 items-center gap-2'>
                  <Chevron open={isActive.content === key && isActive.active} />
                  <span className='truncate'>{key}</span>
                </span>
                <span className='pl-5 shrink-0'>{value}</span>
              </button>
              <Collapsible open={!isDesktop && isActive.content === key && isActive.active} id={toId(key)}>
                <div className='mt-2 rounded-lg bg-white/5 backdrop-blur-md'>
                  <Details keyStr={key} />
                </div>
              </Collapsible>
            </div>
        ))}
        <h4 className='text-start text-2xl'>Speaking</h4>
        {Object.entries(speaking).map(([key, value]) => (
            <div key={key} className='w-full'>
              <button
                type='button'
                aria-expanded={isActive.content === key && isActive.active}
                aria-controls={toId(key)}
                onClick={() => updateContent(key)}
                className={`flex w-full items-center justify-between px-2 py-2 text-left text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400/60 hover:bg-indigo-500 focus:bg-indigo-500 transition-colors ${isActive.content === key && isActive.active ? 'bg-indigo-600' : ''}`}
              >
                <span className='flex min-w-0 items-center gap-2'>
                  <Chevron open={isActive.content === key && isActive.active} />
                  <span className='truncate'>{key}</span>
                </span>
                <span className='pl-5 shrink-0'>{value}</span>
              </button>
              <Collapsible open={!isDesktop && isActive.content === key && isActive.active} id={toId(key)}>
                <div className='mt-2 rounded-lg bg-white/5 backdrop-blur-md'>
                  <Details keyStr={key} />
                </div>
              </Collapsible>
            </div>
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

          {isDesktop && (
            <div className='rounded-lg h-min w-full lg:ml-4 lg:w-61/100 xl:w-62/100 bg-white/5 backdrop-blur-md mt-6'> 
              <Collapsible open={isActive.active} id={'side-panel'}>
                <div>
                  <Details keyStr={ isActive.content }/>
                </div>
              </Collapsible>
            </div>
          )}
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