
import React from 'react';
import './Contact.css';
import { Link, useNavigate } from 'react-router-dom';

function Contact() {
    const navigate = useNavigate();

    const handleBackClick = (event) => {
        event.preventDefault();
        navigate(-1); 
    };

    return (
       <div>
  <header className='contact_header'>
    <div id="contact_navbar">
    <img id="contact_imgone" src="/assets/samplelogo.jpg" alt="logo" />
    <Link id="contact_a1" to="/about" onClick={handleBackClick}>
      <h2 style={{color: 'black'}}>Contact Us</h2>
    </Link>
     
    </div>
    <br /><br /><br /><br /><br />
    <div className="contact_main">
      <br /><br />
      <div id="contact_sub1">
        <div><img src="/assets/locimg.jpg" height="45px" alt='location' /></div>
        <div><h3 style={{marginLeft: 10, color: 'aliceblue'}}> DAYANANDA SAGAR COLLEGE OF ENGINEERING,<br /> SHAVIGE MALLESHWARA HILLS, KUMARSWAMY LAYOUT,<br /> BANGALORE&nbsp;-&nbsp;560&nbsp;111</h3></div>
      </div>
      <br /><br />
      <div id="contact_sub2">
        <div><img src="/assets/mobimg.jpg" height="50px" alt='phone'/></div>
        <div style={{marginLeft: 10}}> <p>  8434351178, 9448988882, 8050516187,<br /> 9611093836</p></div>
        <br /><br /><br />
      </div>
      <br /><br /><br /><br /><br />
    </div>
  </header></div>

    );
}

export default Contact;
