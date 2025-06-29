'use client'; 


import React from 'react'
import { Timeline } from 'rsuite';

        

function ExperienceOverview () {


    return (
      <>
      <div>

        <h4 className='text-start text-2xl m-0 w-full'>Experience Highlights</h4>
        
        <Timeline className='w-70 mt-5'>
            <Timeline.Item>
                <p>Jane Street Estimathon</p>
                <p><small>Participant - Jane Street HQ, New York</small></p>               
                <p><small>June 2025</small></p>
                <p>&nbsp;</p>
            </Timeline.Item>
            <Timeline.Item>
                <p>Goldman Sachs Virtual Insight Series</p>
                <p><small>May 2025 - June 2025</small></p>
                <p>&nbsp;</p>
            </Timeline.Item>
            <Timeline.Item>
                <p>Freelance Software Engineer</p>
                <small>September 2024 - January 2025</small>
                <p>&nbsp;</p>
            </Timeline.Item>
            <Timeline.Item>
                <p>The Tech Cadets - Project Lead</p>
                <small>May 2024 - September 2024</small>
                <p>&nbsp;</p>
            </Timeline.Item>
            <Timeline.Item>
                <p>Headstarter AI Software Engineering Fellow</p>
                <small>July 2024 - September 2024</small>
                <p>&nbsp;</p>
            </Timeline.Item>
            <Timeline.Item>
                <p>VC Deal Sourcing Extern at Revroad</p>
                <small>July 2024 - August 2024</small>
                <p>&nbsp;</p>
            </Timeline.Item>
            <Timeline.Item>
                <p>Vanguard Technology Development Explore Program</p>
                <small>July 2024</small>
                <p>&nbsp;</p>
            </Timeline.Item>
            <Timeline.Item>
                <p>Software @ Scale AI (Contract)</p>
                <small>Jan 2024</small>
                <p>&nbsp;</p>
            </Timeline.Item>
        </Timeline>
      </div>
      </>
    )
}

export default ExperienceOverview