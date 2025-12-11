import React from 'react';
import './Home.css';

function Home() {
  function conn() {
    alert('Redirecting to Contact Page...');
  }

  return (
    <div className="home">
    
      <header className="hero">
        <div className="hero-content">
          <h1>Agriculture Is The Future 🌍</h1>
          <p className="hero-subtitle">
            "From soil to society, agriculture sustains us all."
          </p>
          <ul className="quotes">
            <li>🌱 Agriculture is the foundation of civilization and the heartbeat of a nation.</li>
            <li>🌾 Where the soil meets sweat, the future grows.</li>
            <li>🚜 Farming is not just a profession; it’s a promise to feed the world.</li>
            <li>🌴 From seed to harvest, agriculture sustains life and nurtures hope.</li>
            <li>🍃 Agriculture grows not just crops, but communities and cultures.</li>
          </ul>
        </div>
      </header>

      <section className="features">
     
        <div className="agriculture-list">
          {[
            { icon: "🌾", title: "Subsistence Farming", desc: "Small-scale farming mainly for family consumption with minimal surplus." },
            { icon: "🚜", title: "Commercial Farming", desc: "Large-scale production with modern equipment, focusing on market profit." },
            { icon: "🏞", title: "Shifting Cultivation", desc: "Traditional farming where land is cultivated temporarily and then left to regenerate." },
            { icon: "🌴", title: "Plantation Agriculture", desc: "Cash crops like tea, coffee, and rubber grown on large estates for trade." },
            { icon: "🌱", title: "Mixed Farming", desc: "Combines crop cultivation with livestock rearing for balanced income." },
            { icon: "🍃", title: "Organic Farming", desc: "Eco-friendly farming that avoids synthetic chemicals and promotes soil health." }
          ].map((item, idx) => (
            <div className="agriculture-item" key={idx}>
              <h3>{item.icon} {item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      
      <section className="importance">
        <h2 className="section-title">Why Agriculture Matters?</h2>
        <div className="importance-cards">
          <div className="card">🌍 Provides food security to billions worldwide.</div>
          <div className="card">💰 Backbone of the economy and employment.</div>
          <div className="card">🌿 Ensures sustainability and biodiversity.</div>
          <div className="card">🚜 Drives innovation through modern farming techniques.</div>
        </div>
      </section>

    
      <section className="techniques">
        <h2 className="section-title">Modern Agricultural Techniques</h2>
        <ul className="tech-list">
          <li>💧 Drip Irrigation – Saves water, maximizes crop yield.</li>
          <li>🌞 Solar-powered farming equipment.</li>
          <li>🌾 Precision farming with drones and sensors.</li>
          <li>🍀 Hydroponics & Vertical Farming.</li>
          <li>🌱 Biotechnology for better seed quality.</li>
        </ul>
      </section>

     
      <section className="cta">
        <h2>Need Help or Have Questions?</h2>
        <p>Our team is here to guide farmers with knowledge, tools, and support.</p>
        <button className="cta-btn" onClick={conn}>📞 Contact Us</button>
      </section>
    </div>
  );
}

export default Home;
