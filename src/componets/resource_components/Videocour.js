
import React from 'react';
//import {  useNavigate} from "react-router-dom";
import { Link } from "react-router-dom";
import './Videocour.css'
import {useEffect} from 'react';
import Navbar from './Navbar';

function Videocour() {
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
  <header id='Videocour_head'>
    <Navbar />
    <br />
    <br /><br />
    <br /><br />
    <br /><br />
    <div id="Videocour_vbr">
      <div> 
        <button className='Videocour_button'>
          <a href="https://www.bing.com/aclk?ld=e85BOaGLkCGRuiPh9srWv5TjVUCUy5Y11CTdaxFC1i2AmbaBj8A0DyVkOhWhFcg14o7ck2-bkK1SvTvJHA9YWu1no6gtWAxsS3yb53UqhzZa8O1dX6MKkNnPsJMbBjf4gJDf6MrsIjYnlriI20CMbVq63HAq4m-r6qB41nxazom6_5khh8Y2bbo2cikbSbC80ZXQ5j1w&u=aHR0cHMlM2ElMmYlMmZ3d3cuY291cnNlcmEub3JnJTJmJTNmdXRtX3NvdXJjZSUzZGJnJTI2dXRtX21lZGl1bSUzZHNlbSUyNnV0bV9jYW1wYWlnbiUzZEIyQ19JTkRJQV9fX0ZUQ09GX19hcnRlX2JpbmdfYnJhbmRlZCUyNnV0bV9jb250ZW50JTNkQjJDX0lORElBX19fRlRDT0ZfX2FydGVfYmluZ19icmFuZGVkJTI2Y2FtcGFpZ25pZCUzZDQxNTM3NDAyNiUyNmFkZ3JvdXBpZCUzZDEyMTA1NjI3NzgyOTExNzElMjZkZXZpY2UlM2RjJTI2a2V5d29yZCUzZGNvdXJzZXJhJTI1MjBjb20lMjZtYXRjaHR5cGUlM2RlJTI2bmV0d29yayUzZG8lMjZkZXZpY2Vtb2RlbCUzZCUyNmFkcG9zdGlvbiUzZCUyNmNyZWF0aXZlaWQlM2QlMjZoaWRlX21vYmlsZV9wcm9tbyUyNm1zY2xraWQlM2RhMDk1ZGQwODQyZjYxZGMxMDUyY2I5ZWIzNjkxY2M0MCUyNnV0bV90ZXJtJTNkY291cnNlcmElMjUyMGNvbQ&rlid=a095dd0842f61dc1052cb9eb3691cc40&ntb=1" target="main">
            <img src="/assets/videoimg/Coursera.jpg" height="200px" width="200px" alt="Logo"/>
            <br />
            <h2 style={{textDecoration: 'none', color: 'black'}}>Coursera</h2>
          </a>
        </button>
      </div>
      <div>
        <button className='Videocour_button'>
          <a href="https://www.bing.com/ck/a?!&&p=6f6f6b2798094905JmltdHM9MTY5MjU3NjAwMCZpZ3VpZD0wNzZlMjMxMS0yNTU3LTY3ZDMtMzU3Ni0zMzdkMjRkYzY2NjEmaW5zaWQ9NTI0OQ&ptn=3&hsh=3&fclid=076e2311-2557-67d3-3576-337d24dc6661&psq=infosys+springboard+official+website&u=a1aHR0cHM6Ly9pbmZ5c3ByaW5nYm9hcmQudWsub253aW5nc3Bhbi5jb20vd2ViL2VuLw&ntb=1" target="main">
            <img src="/assets/videoimg/springboard.png" height="200px" width="200px" alt="Logo"/>
            <br />
            <h2 style={{textDecoration: 'none', color: 'black'}}>Infosys Springboard</h2>
          </a>
        </button>
      </div>
      <div>
        <button className='Videocour_button'>
          <a href="https://learning.tcsionhub.in/iDH/India/" target="main">
            <img src="/assets/videoimg/tcs.jpg" height="200px" width="200px" alt="Logo"/>
            <br />
            <h2 style={{textDecoration: 'none', color: 'black'}}>TCS iON</h2>
          </a>
        </button>
      </div>
    </div>
    <br />
    <br />
    <br />
    <br />
    <br />
    <div id="Videocour_vbr2">
      <div>
        <button>
          <a href="https://www.bing.com/ck/a?!&&p=a0065b55734859ebJmltdHM9MTY5MjU3NjAwMCZpZ3VpZD0wNzZlMjMxMS0yNTU3LTY3ZDMtMzU3Ni0zMzdkMjRkYzY2NjEmaW5zaWQ9NTIzNQ&ptn=3&hsh=3&fclid=076e2311-2557-67d3-3576-337d24dc6661&psq=great+learning+official+website&u=a1aHR0cHM6Ly93d3cubXlncmVhdGxlYXJuaW5nLmNvbS8&ntb=1" target="main">
            <img src="/assets/videoimg/great.jpg" height="200px" width="200px" alt="Logo"/>
            <br />
            <h2 style={{textDecoration: 'none', color: 'black'}}>Great Learning</h2>
          </a>
        </button>
      </div>
      <div>
        <button className='Videocour_button'>
          <a href="https://www.bing.com/ck/a?!&&p=d34d8d81603ed593JmltdHM9MTY5MjU3NjAwMCZpZ3VpZD0wNzZlMjMxMS0yNTU3LTY3ZDMtMzU3Ni0zMzdkMjRkYzY2NjEmaW5zaWQ9NTIzOQ&ptn=3&hsh=3&fclid=076e2311-2557-67d3-3576-337d24dc6661&psq=machinelearning.org.in&u=a1aHR0cHM6Ly9tYWNoaW5lbGVhcm5pbmcub3JnLmluL2NvdXJzZXMv&ntb=1" target="main">
            <img src="/assets/videoimg/machine.png" height="200px" width="200px" alt="Logo"/>
            <br />
            <h2 style={{textDecoration: 'none', color: 'black'}}>Machine Learning</h2>
          </a>
        </button>
      </div>
    </div>
  </header>
  <footer className="Videocour_footer">
          <img style={{ maxWidth: 100 }} src="/assets/footerlogo.png" alt="Logo" />
          <ul className="Videocour_footer-links">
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

export default Videocour;
