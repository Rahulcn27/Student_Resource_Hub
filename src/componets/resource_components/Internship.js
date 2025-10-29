
import React from 'react';
//import {  useNavigate } from "react-router-dom";
import { Link} from "react-router-dom";
import './Internship.css'
import {useEffect} from 'react';
import Navbar from './Navbar';
function Internship() {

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
  <header id='internship_head'>
    <Navbar />
    <br /> 
    <br />
    <br />   
    <br /> 
    <br />
    <br />
    <br />
    <br />   
    <div id="internship_bbr">
      <div> 
        <button className='internship_button'>
          <a href="https://www.bing.com/ck/a?!&&p=ca4fd8ee03333dd8JmltdHM9MTY5MjU3NjAwMCZpZ3VpZD0wNzZlMjMxMS0yNTU3LTY3ZDMtMzU3Ni0zMzdkMjRkYzY2NjEmaW5zaWQ9NTIxMw&ptn=3&hsh=3&fclid=076e2311-2557-67d3-3576-337d24dc6661&psq=linkedin+website&u=a1aHR0cHM6Ly93d3cubGlua2VkaW4uY29tLw&ntb=1" target="main">
            <img src="/assets/internimg/link.jpg" height="200px" width="200px" alt="logo"/>
            <br />
            <h2 style={{textDecoration: 'none', color: 'black'}}>Linkedin</h2>
          </a>
        </button>
      </div>
      <div>
        <button className='internship_button'>
          <a href="https://www.bing.com/ck/a?!&&p=6e49d74003c8e53bJmltdHM9MTY5MjU3NjAwMCZpZ3VpZD0wNzZlMjMxMS0yNTU3LTY3ZDMtMzU3Ni0zMzdkMjRkYzY2NjEmaW5zaWQ9NTIxOA&ptn=3&hsh=3&fclid=076e2311-2557-67d3-3576-337d24dc6661&psq=internshala+official+website&u=a1aHR0cHM6Ly9pbnRlcm5zaGFsYS5jb20v&ntb=1" target="main">
            <img src="/assets/internimg/internship.jpg" height="200px" width="200px" alt='logo'/>
            <br />
            <h2 style={{textDecoration: 'none', color: 'black'}}>Internshala</h2>
          </a>
        </button>
        <br />
        <br />
        <br />
        <br /> 
        <br />
        <br />
        <br />
        <br />   
      </div>
    </div>
  </header>
  <footer className="internship_footer">
          <img style={{ maxWidth: 100 }} src="/assets/footerlogo.png" alt="Logo" />
          <ul className="internship_footer-links">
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

export default Internship;
