import React from 'react';
import './About.css';
import { Link, useNavigate } from 'react-router-dom';

function About() {
    const navigate = useNavigate();

    const handleBackClick = (event) => {
        event.preventDefault();
        navigate(-1); 
    };

    return (
        <div>
            <header className='about_header'>
                <div id="about_navbar">
                <img id="about_imgone" src="/assets/samplelogo.jpg" alt="logo" />
                    <Link id="about_a1"  onClick={handleBackClick}>
                        <h2 style={{color: 'black'}}>About</h2>
                    </Link>
                   
                </div>
                <br /><br /><br /><br /><br />
                <h2 className='about_h2'>
                In today's digital age, students often rely on various online resources <br/> to enhance their knowledge and skills in fields like competitive programming, <br/> software development, and more. <br/><br/>
However, navigating through the vast array of websites for different purposes can be <br/> challenging and time-consuming. <br/><br/>
To address this issue, we propose the development of a comprehensive website that serves <br/> as a centralized platform, connecting students to all the necessary <br/> sites and resources.
                </h2>
            </header>
           
        </div>
    );
}

export default About;
