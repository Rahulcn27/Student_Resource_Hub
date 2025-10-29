
import React from 'react';
import './Competitive.css'
import { Link} from 'react-router-dom';
//import { useNavigate } from 'react-router-dom';
import {useEffect} from 'react';
import Navbar from './Navbar';

function Competitive() {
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
  <header id='conpetitive_head'>
    {/* Navbar */}
  <Navbar />
    <br /><br /><br /><br />
    <br />
    <br />
    <br />
    <div id="conpetitive_cpbr">
      <div> 
        <button className='conpetitive_button'>
          <a href="https://www.bing.com/ck/a?!&&p=39aa2ed2f44a4736JmltdHM9MTY5MjU3NjAwMCZpZ3VpZD0wNzZlMjMxMS0yNTU3LTY3ZDMtMzU3Ni0zMzdkMjRkYzY2NjEmaW5zaWQ9NTIwMw&ptn=3&hsh=3&fclid=076e2311-2557-67d3-3576-337d24dc6661&psq=codechef&u=a1aHR0cHM6Ly93d3cuY29kZWNoZWYuY29tLw&ntb=1" target="main">
            <img src="/assets/compimg/CodeChef.webp" height="200px" width="200px" alt='logo'/>
            <h2 style={{textDecoration: 'none', color: 'black'}}>Code Chef</h2>
          </a>
        </button>
      </div>
      <div>
        <button className='conpetitive_button'>
          <a href="https://www.bing.com/ck/a?!&&p=02791f9b6ce5731eJmltdHM9MTY5MjU3NjAwMCZpZ3VpZD0wNzZlMjMxMS0yNTU3LTY3ZDMtMzU3Ni0zMzdkMjRkYzY2NjEmaW5zaWQ9NTIyMQ&ptn=3&hsh=3&fclid=076e2311-2557-67d3-3576-337d24dc6661&psq=hackerrank&u=a1aHR0cHM6Ly93d3cuaGFja2VycmFuay5jb20v&ntb=1" target="main">
            <img src="/assets/compimg/hacker.jpg" height="200px" width="200px" alt='logo'/>
            <br />
            <h2 style={{textDecoration: 'none', color: 'black'}}>Hackerrank</h2>
          </a>
        </button>
      </div>
      <div>
        <button className='conpetitive_button'>
          <a href="https://www.bing.com/ck/a?!&&p=c304d7990c147184JmltdHM9MTY5MjU3NjAwMCZpZ3VpZD0wNzZlMjMxMS0yNTU3LTY3ZDMtMzU3Ni0zMzdkMjRkYzY2NjEmaW5zaWQ9NTIxNw&ptn=3&hsh=3&fclid=076e2311-2557-67d3-3576-337d24dc6661&psq=topcoder&u=a1aHR0cHM6Ly93d3cudG9wY29kZXIuY29tLw&ntb=1" target="main">
            <img src="/assets/compimg/topcoder.png" height="200px" width="200px" alt='logo'/>
            <br />
            <h2 style={{textDecoration: 'none', color: 'black'}}>Top Coder</h2>
          </a>
        </button>
      </div>
    </div>
    <br /><br /><br /><br /><br /><br /></header>
   <footer className="conpetitive_footer">
          <img style={{ maxWidth: 100 }} src="/assets/footerlogo.png" alt="Logo" />
          <ul className="conpetitive_footer-links">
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

export default Competitive;
