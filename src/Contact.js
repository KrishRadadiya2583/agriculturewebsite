import React, { useState } from "react";
import axios from "axios";
import "./contact.css";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/contact", form);
    alert("Contact info sent to server!");
  };

  function connect() {
    alert("🌱 Our Team Will Respond To You In 2 to 3 Hours (Working Days)");
  }

  return (
    <div className="contact-page">
      
      <header className="contact-header">
        <div className="overlay">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3043/3043812.png"
            alt="KR AgriSolution Logo"
            className="company-logo"
          />
          <h1>🌾 KR AgriSolution</h1>
          <p>Bringing Technology to Farming for a Greener Future</p>
        </div>
      </header>

      
      <div className="contact-main">

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>📩 Get in Touch</h2>
          <label>👤 Name:</label>
          <input
            name="name"
            placeholder="Enter your name"
            onChange={handleChange}
            required
          />

          <label>📧 Email:</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            onChange={handleChange}
            required
          />

          <label>💬 Message:</label>
          <textarea
            name="message"
            placeholder="Write your message..."
            rows="4"
            onChange={handleChange}
            required
          ></textarea>

          <button type="submit" onClick={connect}>
            🚜 Send Message
          </button>
        </form>

      
        <div className="contact-info">
          <h2>🌱 Contact Information</h2>
          <p>
            <strong>Email:</strong> contact@kragrisolution.com
          </p>
          <p>
            <strong>Phone:</strong> +91 98765 43210
          </p>
          <p>
            <strong>Address:</strong> Green Valley, Junagadh, Gujarat, India
          </p>

         
          <div className="social-links">
            <h3>🌍 Connect With Us</h3>
            <div className="social-icons">
              <a href="https://facebook.com" target="_blank" rel="noreferrer">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/733/733547.png"
                  alt="Facebook"
                />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/733/733558.png"
                  alt="Instagram"
                />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/733/733579.png"
                  alt="Twitter"
                />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/733/733561.png"
                  alt="LinkedIn"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
