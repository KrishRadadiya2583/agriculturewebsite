import './about.css'
import React from 'react';

import farmImg from './photo/farm.jpg';
import tractorImg from './photo/tractor.jpg';
import soilImg from './photo/soil.jpg';
import marketImg from './photo/market.jpg';

function About() {
  return (
    <div className="about-page">

      
      <header className="about-header">
        <h1>🌾 Welcome to <span className="highlight">KR Agri Solutions</span></h1>
        <p>Empowering Farmers • Driving Innovation • Building a Sustainable Future</p>
      </header>

     
      <section className="feature-card">
        <h2>🌿 Who We Are</h2>
        <p>
          KR Agri Solutions is a one-stop platform designed to revolutionize farming. 
          We bring together technology, expert guidance, and community-driven support 
          to help farmers thrive in today’s agricultural world.
        </p>
      </section>

      
      <section className="card-grid">
        <div className="card">
          <img src={farmImg} alt="Mission" />
          <h3>🎯 Our Mission</h3>
          <p>
            To empower farmers with the tools, resources, and knowledge they need 
            to achieve higher yields, profitability, and sustainability.
          </p>
        </div>
        <div className="card">
          <img src={tractorImg} alt="Vision" />
          <h3>🌍 Our Vision</h3>
          <p>
            A future where agriculture combines traditional wisdom with 
            modern technology — ensuring food security and farmer well-being worldwide.
          </p>
        </div>
      </section>

      
      <section className="feature-card">
        <h2>🚜 What We Offer</h2>
        <div className="offer-grid">
          <div className="offer-card">
            <img src={soilImg} alt="Crop Advisory" />
            <h4>📊 Crop Advisory</h4>
            <p>Get expert advice on crop planning, pest management, and weather-based decisions.</p>
          </div>
          <div className="offer-card">
            <img src={marketImg} alt="Market" />
            <h4>💹 Market Updates</h4>
            <p>Stay updated with mandi prices and demand trends to maximize profits.</p>
          </div>
          <div className="offer-card">
            <img src={tractorImg} alt="Farming" />
            <h4>🌱 Modern Techniques</h4>
            <p>Adopt precision farming, organic practices & innovative technologies.</p>
          </div>
          <div className="offer-card">
            <img src={farmImg} alt="Training" />
            <h4>🎓 Training</h4>
            <p>Join online/offline workshops & training programs to enhance skills.</p>
          </div>
        </div>
      </section>

    
      <section className="feature-card">
        <h2>🌱 Why Choose Us?</h2>
        <ul className="why-list">
          <li>👨‍🔬 Backed by agricultural scientists & experts.</li>
          <li>📍 Customized solutions for region, soil & crops.</li>
          <li>📱 Easy-to-use platform with multi-language support.</li>
          <li>♻️ Commitment to eco-friendly, sustainable farming.</li>
        </ul>
      </section>

    
      <section className="impact-grid">
        <div className="impact-card">
          <h2>10K+</h2>
          <p>Farmers Trained</p>
        </div>
        <div className="impact-card">
          <h2>50+</h2>
          <p>Workshops Conducted</p>
        </div>
        <div className="impact-card">
          <h2>12+</h2>
          <p>States Reached</p>
        </div>
        <div className="impact-card">
          <h2>30%</h2>
          <p>Average Yield Increase</p>
        </div>
      </section>

 
      <section className="feature-card">
        <h2>💬 Farmer Testimonials</h2>
        <blockquote>
          "Thanks to KR Agri Solutions, I learned about soil health & smart irrigation. 
          My harvest has increased, and my income is more stable!" — Krish Radadiya, Gujarat
        </blockquote>
      </section>

     
      <section className="cta">
        <h2>📢 Join Our Mission</h2>
        <p>
          🧑‍🌾 Be part of the KR Agri Solutions family.<br />
          💬 Have questions? Visit our <strong>Contact Us</strong> page.<br />
          🚀 Start your journey today and grow smarter with us!
        </p>
        <button className="cta-btn">Get Started</button>
      </section>

    </div>
  );
}

export default About;
