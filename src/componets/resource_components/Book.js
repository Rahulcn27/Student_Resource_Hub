
import React from 'react';
import './Book.css';
import { Link} from 'react-router-dom';
import {useEffect} from 'react';
import Navbar from './Navbar';
function Book() {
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
  <header id="book_head">
   {/* Navbar */}
   <Navbar />
    <br /><br /><br /><br />
    <br /><br />
    <div id="book_bbr">
      <div> 
        <button className='book_button'>
          <a href="https://www.bing.com/ck/a?!&&p=8b340f1797df5b22JmltdHM9MTY5MjU3NjAwMCZpZ3VpZD0wNzZlMjMxMS0yNTU3LTY3ZDMtMzU3Ni0zMzdkMjRkYzY2NjEmaW5zaWQ9NTE5OA&ptn=3&hsh=3&fclid=076e2311-2557-67d3-3576-337d24dc6661&psq=z+library+official+website&u=a1aHR0cHM6Ly96LWxpYi5pcy8&ntb=1" target="main">
            <img src="/assets/bookimg/zlibrary.webp" height="200px" width="200px" alt="logo"/>
            <br />
            <h2 style={{textDecoration: 'none', color: 'black'}}>Z Library</h2>
          </a>
        </button>
      </div>
      <div>
        <button className='book_button'>
          <a href="https://www.bing.com/ck/a?!&&p=5321a25829198a7fJmltdHM9MTY5MjU3NjAwMCZpZ3VpZD0wNzZlMjMxMS0yNTU3LTY3ZDMtMzU3Ni0zMzdkMjRkYzY2NjEmaW5zaWQ9NTIwNw&ptn=3&hsh=3&fclid=076e2311-2557-67d3-3576-337d24dc6661&psq=open+library+official+website&u=a1aHR0cHM6Ly9vcGVubGlicmFyeS5vcmcv&ntb=1" target="main">
            <img src="/assets/bookimg/open.jpg" height="200px" width="200px" alt="logo"/>
            <br />
            <h2 style={{textDecoration: 'none', color: 'black'}}>Open Library</h2>
          </a>
        </button>
      </div>
      <div>
        <button className='book_button'>
          <a href="https://www.bing.com/ck/a?!&&p=b3770fe9a46490a2JmltdHM9MTY5MjU3NjAwMCZpZ3VpZD0wNzZlMjMxMS0yNTU3LTY3ZDMtMzU3Ni0zMzdkMjRkYzY2NjEmaW5zaWQ9NTIxNQ&ptn=3&hsh=3&fclid=076e2311-2557-67d3-3576-337d24dc6661&psq=project+gutenberg+official+website&u=a1aHR0cHM6Ly93d3cuZ3V0ZW5iZXJnLm9yZy8&ntb=1" target="main">
            <img src="/assets/bookimg/project.jpg" height="200px" width="200px" alt="logo"/>
            <br />
            <h2 style={{textDecoration: 'none', color: 'black'}}>Project Gutenberg</h2>
          </a>
        </button>
      </div>
    </div>
  </header>
  <footer className="book_footer">
        <img style={{ maxWidth: 100 }} src="/assets/footerlogo.png" alt="Logo" />
        <ul className="book_footer-links">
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

export default Book;
