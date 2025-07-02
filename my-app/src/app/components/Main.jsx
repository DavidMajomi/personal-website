'use client'; 

import React from 'react'
import Typewriter from 'typewriter-effect';
import '../css/Main.css'

function Main() {

    function scrollDownPage() {
        window.scrollBy(0, window.innerHeight);
    }


  return (
    <>
    <section id="home">
    <div className='relative bg-cover bg-[url(./assets/oooscillate.svg)] bg-no-repeat min-h-svh'>
        <div className="px-2 sm:px-10 md:px-20 pt-[10svh] sm:pt-[15svh] fade-in">

        <h1 className='text-4xl sm:text-[3.2em]'>Hi, I'm David Majomi</h1>
        <div className='sm:text-base md:text-lg lg:text-xl: xl:text-4xl'>
            <div className=''>
                <Typewriter
                    onInit={(typewriter) => {
                        typewriter.typeString('Computer Science & Mathematics Student | Software Engineer | 1x Rutgers ACM Hackathon Winner')
                        .start();
                    }}
                />
                <p>&nbsp;</p>
                <p>I am a CS & Math double major at Rutgers University
                    passionate about leveraging technology to enhance human capabilities from learning to decision making, while ensuring tech and AI systems remain transparent, and human centered.</p>
                <p>&nbsp;</p>
            </div>
            <h3>TECHNICAL SKILLS:</h3>
            <div className=''>
                <li>Backend: Flask, REST APIs, PHP, MariaDB/MySQL, SQLite3, Docker</li>
                <li>Fronten: HtML, CSS, Javascript, React Js</li>
                <li>Languages: C++, Python, Java, SQL, GO</li>
                <li>Development Tools: Git, GitHub, VS Code, Code Blocks, VCPKG, CMAKE, Make</li>
                <li>Libraries & Frameworks: Boost C++, SQLAlchemy, Pandas, Streamlit, Fernet</li>
            </div>

        </div>
      </div>

      <div onClick={scrollDownPage} className='absolute inset-x-0 bottom-0 bg-opacity-0 m-5 flex justify-center'>
                <button className='bg-opacity-0'>
                    <svg className='h-10 bg-opacity-0' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><path fill="#ffffff" d="M169.4 470.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 370.8 224 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 306.7L54.6 265.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>
                </button>
        </div>
    </div>
    </section>
    </>
  )
}

export default Main;