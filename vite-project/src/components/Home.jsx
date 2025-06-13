import React from 'react'
import Typewriter from 'typewriter-effect';
import '../css/Home.css'

function Home() {
    return (
        <>
            <div className=' bg-cover bg-[url(./assets/oooscillate.svg)] bg-no-repeat min-h-svh'>
                <div className="px-2 sm:px-10 md:px-20 pt-[10svh] sm:pt-[20svh] fade-in">

                    <h1 className='text-4xl sm:text-[3.2em]'>Hi, I'm David Majomi</h1>
                    <div className='sm:text-base md:text-lg lg:text-xl: xl:text-4xl'>
                        <div className='text-[#aea9ce]'>
                            <Typewriter
                                onInit={(typewriter) => {
                                    typewriter.typeString('Computer Science & Mathematics Student | Software Engineer | 1x Rutgers ACM Hackathon Winner')
                                    .start();
                                }}
                            />
                            <p>&nbsp;</p>
                            <p>I am a Computer Science and Mathematics double major at Rutgers University set to graduate in May 2026.
                                As the President of the Math Club and a Staff Writer for the College Newspaper, 
                                I combine technical expertise with leadership and communication skills, consistently applying them to solve problems and drive meaningful change.</p>
                            <p>&nbsp;</p>
                        </div>
                        <h3>TECHNICAL SKILLS:</h3>
                        <div className='text-[#aea9ce]'>
                            <li>Backend: Flask, REST APIs, PHP, MariaDB/MySQL, SQLite3, Docker</li>
                            <li>Fronten: HtML, CSS, Javascript, React Js</li>
                            <li>Languages: C++, Python, Java, SQL, GO</li>
                            <li>Development Tools: Git, GitHub, VS Code, Code Blocks, VCPKG, CMAKE, Make</li>
                            <li>Libraries & Frameworks: Boost C++, SQLAlchemy, Pandas, Streamlit, Fernet</li>
                        </div>

                    </div>
                </div>
            </div>
            
        </>
    )
}

export default Home;