import './Home.css'; 
import { Link } from "react-router-dom";
import Navbar from "./componets/resource_components/Navbar";

function Home() {
  
  return (
    
    <div>
      <header id="head">
      
            {/* Navbar */}
            <Navbar />

        <br />
        <div id="text1">
          <h2>BETTER EDUCATION FOR BETTER</h2>
        </div>
        <div id="text2">
          <h1 style={{ height: 100 }}> WORLD</h1>
        </div>
        <div className="container">
          <img className="image" src="/assets/l1.jpg" height="30px" alt="Best Industry Leaders" />
          <p className="text" style={{ color: "white" }}>
            BEST INDUSTRY<br />
            LEADERS
          </p>
        </div>
        <div className="container1">
          <img className="image1" src="/assets/l2.jpg" height="30px" alt="Learn Courses Online" />
          <p className="text1" style={{ color: "white" }}>
            LEARN COURSES<br />
            ONLINE
          </p>
        </div>
        <div className="container2">
          <img className="image2" src="/assets/l3.jpg" height="30px" alt="Get Books Online" />
          <p className="text2" style={{ color: "white" }}>
            GET BOOKS<br />
            ONLINE
          </p>
        </div>
      </header>

      <header id="der" style={{ backgroundImage: 'url("/assets/online.jpg")' }}>
        <br />
        <div id="br1">
          <button>
            <Link to="/competitive">
              <img src="/assets/homeimg/comppro.jpg" height="200px" width="200px" alt="Competitive Programming" />
              <h2 style={{ textDecoration: "none", color: "black" }}>
                Competitive <br /> Programming
              </h2>
            </Link>
          </button>
          <button>
            <Link to="/videocour">
              <img src="/assets/homeimg/online.webp" height="200px" width="200px" alt="Video Courses" />
              <h2 style={{ textDecoration: "none", color: "black" }}>Video Courses</h2>
            </Link>
          </button>
          <button>
            <Link to="/book">
              <img src="/assets/homeimg/ebook.png" height="200px" width="200px" alt="eBooks" />
              <h2 style={{ textDecoration: "none", color: "black" }}>eBooks</h2>
            </Link>
          </button>
        </div>

        <br />
        <div id="br2">
          <button>
            <Link to="/hackathon">
              <img src="/assets/homeimg/hack.png" height="200px" width="200px" alt="Hackathon" />
              <h2 style={{ textDecoration: "none", color: "black" }}>Hackathon</h2>
            </Link>
          </button>
          <button>
            <Link to="/internship">
              <img src="/assets/homeimg/intern.jpg" height="200px" width="200px" alt="Internship" />
              <h2 style={{textDecoration: 'none', color: 'black'}}>Internship</h2>
            </Link>
          </button>
          <button>
            <a href="https://github.com/explore" target="_blank" rel="noopener noreferrer">
              <img src="/assets/homeimg/git.png" height="200px" width="200px" alt="GitHub Repos" />
              <h2 style={{ textDecoration: "none", color: "black" }}>GitHub Repos</h2>
            </a>
          </button>
        </div>
      </header>

      <footer className="footer">
        <img style={{ maxWidth: 100 }} src="/assets/footerlogo.png" alt="Logo" />
        <ul className="footer-links">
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

export default Home;
