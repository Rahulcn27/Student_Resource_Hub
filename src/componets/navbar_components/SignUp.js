import React, { useState, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./SignUp.css"; // Import CSS

function SignUp() {
  const navigate = useNavigate();

  const [userData, setUserData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    confirm_password: "",
    phone_number: "",
    country_code: "+91",
    agree: false,
  });

  const handleSignUp = useCallback(async (formData) => {
    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Sign up failed");
      }

      alert("Account created successfully! Redirecting to login...");
      navigate("/login");
    } catch (err) {
      alert(err.message);
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setUserData((prevState) => ({
      ...prevState,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const validateForm = () => {
    const { first_name, last_name, email, password, confirm_password, phone_number, agree } = userData;

    if (!first_name || !last_name || !email || !password || !confirm_password || !phone_number || !agree) {
      alert("All fields are required");
      return false;
    }
    if (password !== confirm_password) {
      alert("Passwords do not match");
      return false;
    }
    return true;
  };

  return (
    <div className="signup_body">
      <div id="signup_navbar">
        <img id="imgone" src="/assets/samplelogo.jpg" alt="logo" />
      </div>

      <div className="signup-container">
        <h2 className="signup-h2">Sign Up</h2>

        <form id="SignUpForm" onSubmit={(e) => {
          e.preventDefault();
          if (validateForm()) {
            handleSignUp(userData);
          }
        }}>
          <div className="signup-input-group">
            <label className="signup-label" htmlFor="first_name">First Name:</label>
            <input type="text" name="first_name" value={userData.first_name} onChange={handleChange} className="signup-input" id="first_name" />
          </div>

          <div className="signup-input-group">
            <label className="signup-label" htmlFor="last_name">Last Name:</label>
            <input type="text" name="last_name" value={userData.last_name} onChange={handleChange} className="signup-input" id="last_name" />
          </div>

          <div className="signup-input-group">
            <label className="signup-label" htmlFor="phone_number">Phone Number:</label>
            <div className="phone-container">
              <select className="country-code-dropdown" name="country_code" value={userData.country_code} onChange={handleChange}>
                <option value="+1">+1(US)</option>
                <option value="+91">+91(IN)</option>
                <option value="+44">+44(UK)</option>
                <option value="+61">+61(AU)</option>
                <option value="+81">+81(JP)</option>
                <option value="+49">+49(DE)</option>
                <option value="+33">+33(FR)</option>
                <option value="+86">+86(CN)</option>
              </select>
              <input type="tel" name="phone_number" value={userData.phone_number} onChange={handleChange} className="signup-input signup-input-phone" id="phone_number" />
            </div>
          </div>

          <div className="signup-input-group">
            <label className="signup-label" htmlFor="email">Email:</label>
            <input type="email" name="email" value={userData.email} onChange={handleChange} className="signup-input" id="email" />
          </div>

          <div className="signup-input-group">
            <label className="signup-label" htmlFor="password">Password:</label>
            <input type="password" name="password" value={userData.password} onChange={handleChange} className="signup-input" id="password" />
          </div>

          <div className="signup-input-group">
            <label className="signup-label" htmlFor="confirm_password">Confirm Password:</label>
            <input type="password" name="confirm_password" value={userData.confirm_password} onChange={handleChange} className="signup-input" id="confirm_password" />
          </div>

          <div className="signup-input-group">
            <input id="agree" name="agree" type="checkbox" checked={userData.agree} onChange={handleChange} />
            <label htmlFor="agree" style={{textAlign:'center'}}>Agree to terms and policy</label>
          </div>

          <button className="signup-button" type="submit">Sign Up</button>
        </form>

        <p>Already have an account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  );
}

export default SignUp;
