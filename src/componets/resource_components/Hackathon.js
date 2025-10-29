
import React from 'react';
//import {useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import './Hackathon.css'
import {useEffect} from 'react';
import Navbar from './Navbar';

function Hackathon() {
  useEffect(() => {
    window.scrollTo(0, 0); 
}, []);

  // const navigate = useNavigate();

  // const handleBackClick = (event) => {
  //     event.preventDefault();
  //     navigate(-1); 
  // };

  return (
       <div>
  <header id='hackathon_head'>
    <Navbar />
    <br /><br /><br /><br />
    <br />
    <br />
    <div id="hackathon_hbr">
      <div> 
        <button>
          <a href="https://mlh.io/" target="main">
            <img src="/assets/hackimg/R.jpg" height="200px" width="200px" alt="logo" />
            <br />
            <h2 className='hackathon_h2' style={{textDecoration: 'none', color: 'black'}}>Major League <br />Hacking</h2>
          </a>
        </button>
      </div>
      <div>
        <button>
          <a href="https://devpost.com/" target="main">
            <img src="/assets/hackimg/dev.png" height="200px" width="200px" alt="logo" />
            <br />
            <h2 className='hackathon_h2'  style={{textDecoration: 'none', color: 'black'}}>Devpost</h2>
          </a>
        </button>
      </div>
    </div></header>
   <footer className="hackathon_footer">
          <img style={{ maxWidth: 100 }} src="/assets/footerlogo.png" alt="Logo" />
          <ul className="hackathon_footer-links">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/videocour">Courses</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
          <p>© 2023 Your Educational Website. All rights reserved.</p>
          <p>Designed by Immortal Soul</p>
        </footer>
</div>

    );
}

export default Hackathon;
