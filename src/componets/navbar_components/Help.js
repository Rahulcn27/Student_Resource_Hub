
import React from 'react';
import './Help.css'
import { Link, useNavigate } from 'react-router-dom';

function Help() {
  const navigate = useNavigate();

  const handleBackClick = (event) => {
      event.preventDefault();
      navigate(-1); 
  };

  return (
     <div>
  <header className='help_header'>
    <div id="help_navbar">
      <img id="help_imgone" src="/assets/samplelogo.jpg" alt="logo" />
      <Link id="help_a1" to="/about" onClick={handleBackClick}>
      <h2 style={{color: 'black'}}>Help</h2>
    </Link>
    </div>
    <br /><br />
    <h1 className='help_h1'>Help Center</h1>
    <p className='help_p'>Welcome to our help center! If you're experiencing any issues, here are some common solutions:</p>
    <br/><br/>
    <h2 className='help_h2'>FAQs</h2><br/>
    <p className='help_p'><strong>Q: How do use this wedsite?</strong><br />A: Student Resourse comprehensive website that serves
      as a centralized platform,<br /> connecting students to all the necessary
      sites and resources....</p><br/>
    <p className='help_p'><strong>Q: What are the resources that i can access throught this website ?</strong><br />A: Many resourceful websites related to Competitive programming, Vedio Cources, Hackathons, Internships, <br /> eBooks and others can be accessed using this website...</p>
    <br/>
    <h2 className='help_h2'>Contact Us</h2>
    <p className='help_p'>If you need further assistance, feel free to contact our support team at 777immortalsoul3@gmail.com or call us at +91 8431351178. <br /> <br /> </p>
    
  </header></div>

    );
}

export default Help;
