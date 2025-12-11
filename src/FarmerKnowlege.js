import React from "react";
import './farmer.css';

function FarmersKnowledgeCenter() {
  return (
    <div className="knowledge-center">
      <h1 className="main-title">🌾 Farmers' Knowledge Center</h1>
      <p className="main-subtitle">
        Learn, Grow, and Prosper — trusted resources and smart solutions for every farmer.  
        Explore cultivation guides, market insights, and innovative techniques to boost productivity sustainably.
      </p>

      {/* Quick Resource Cards */}
      <div className="info-grid">
        <div className="info-card">
          <h3>🌱 Crop Cultivation Guides</h3>
          <p>Wheat, paddy, vegetables, orchards — step-by-step cultivation tips for better yields.</p>
        </div>

        <div className="info-card">
          <h3>🛡 Pest & Disease Management</h3>
          <p>Prevention, early detection, and organic control methods to protect crops naturally.</p>
        </div>

        <div className="info-card">
          <h3>🌤 Weather Smart Farming</h3>
          <p>Adaptation techniques for changing climate and water management tips.</p>
        </div>

        <div className="info-card">
          <h3>🧪 Soil Health & Fertility</h3>
          <p>Soil testing, composting, and natural fertility boosters to keep land healthy.</p>
        </div>

        <div className="info-card">
          <h3>🚜 Modern Techniques</h3>
          <p>Drip irrigation, precision farming, hydroponics, and greenhouse basics.</p>
        </div>

        <div className="info-card">
          <h3>📈 Market & Business Tips</h3>
          <p>Pricing, marketing, and export considerations to maximize farm income.</p>
        </div>
      </div>

      {/* Farming Tips Section */}
      <div className="agri-container">
        <div className="agri-section">
          <h2 className="agri-section-title">🌟 Farming Tips & Insights</h2>
          <ul className="agri-list">
            <li><strong>🌿 Crop Rotation:</strong> Restores soil fertility, breaks pest cycles, and improves yields.</li>
            <li><strong>🍀 Organic Farming:</strong> Use compost, manure & bio-fertilizers for chemical-free farming.</li>
            <li><strong>💧 Water Management:</strong> Drip & sprinkler irrigation for water efficiency.</li>
            <li><strong>🐞 Pest Control:</strong> Adopt Integrated Pest Management (IPM) using natural methods.</li>
            <li><strong>📦 Post-Harvest Care:</strong> Proper drying & storage increases crop value.</li>
            <li><strong>🧪 Soil Testing:</strong> Know your soil’s nutrients & apply balanced fertilizers.</li>
            <li><strong>🌍 Climate-Resilient Practices:</strong> Drought/flood-resistant varieties & mulching.</li>
            <li><strong>🌱 Seed Selection:</strong> Certified seeds ensure higher germination & better yields.</li>
            <li><strong>🌾 Weed Management:</strong> Timely removal prevents nutrient & water competition.</li>
            <li><strong>📓 Farm Record Keeping:</strong> Track inputs, yields & expenses for better decisions.</li>
            <li><strong>🌳 Agroforestry & Intercropping:</strong> Enhances biodiversity & reduces risk.</li>
            <li><strong>🤖 Smart Farming:</strong> Drones, soil sensors & farm apps for precision farming.</li>
          </ul>
        </div>
      </div>

      {/* Agricultural Seasons */}
      <div className="agri-container">
        <div className="agri-section">
          <h2 className="agri-section-title">📅 Agricultural Seasons & Suitable Crops</h2>
          <ul className="agri-list">
            <li><strong>🌧 Kharif (June–Oct):</strong> Rice, maize, sorghum, millet, cotton, pulses.</li>
            <li><strong>❄️ Rabi (Oct–Mar):</strong> Wheat, barley, mustard, peas, chickpeas.</li>
            <li><strong>☀️ Zaid (Mar–Jun):</strong> Watermelon, cucumber, pumpkin, summer maize.</li>
            <li><strong>🌴 Perennial:</strong> Sugarcane, banana, coconut, tea, coffee.</li>
            <li><strong>📍 Region-Specific:</strong> Paddy in coastal regions, wheat in plains, millets in arid zones.</li>
            <li><strong>🌍 Climate-Adaptive:</strong> Drought/flood-resistant crops for resilience.</li>
          </ul>
        </div>
      </div>

      {/* New Sections */}
      <div className="agri-container">
        {/* Success Stories */}
        <div className="agri-section">
          <h2 className="agri-section-title">🌟 Farmer Success Stories</h2>
          <p>Read inspiring journeys of farmers who adopted modern techniques, switched to organic farming, and doubled their incomes.</p>
          <ul className="agri-list">
            <li>👨‍🌾 A farmer in Punjab increased wheat yields by 30% using precision farming.</li>
            <li>🌿 An organic farmer in Maharashtra now exports vegetables globally.</li>
            <li>🚜 A cooperative in Karnataka adopted drip irrigation and saved 50% water.</li>
          </ul>
        </div>

        {/* Govt Schemes */}
        <div className="agri-section">
          <h2 className="agri-section-title">🏛 Government Schemes & Support</h2>
          <ul className="agri-list">
            <li>💰 <strong>PM-Kisan:</strong> Direct income support to farmers.</li>
            <li>🧪 <strong>Soil Health Card:</strong> Free soil testing & recommendations.</li>
            <li>🚜 <strong>PMFBY:</strong> Crop insurance for risk management.</li>
            <li>🌞 <strong>KUSUM Scheme:</strong> Subsidy on solar pumps for irrigation.</li>
            <li>🏦 <strong>Agri Loans:</strong> Easy credit access for seeds, machinery & inputs.</li>
          </ul>
        </div>

        {/* Innovations */}
        <div className="agri-section">
          <h2 className="agri-section-title">🚀 Innovations in Agriculture</h2>
          <ul className="agri-list">
            <li>📡 Satellite data for weather forecasting & crop monitoring.</li>
            <li>🤖 AI & IoT sensors for real-time soil & crop health analysis.</li>
            <li>💧 Automated irrigation systems with mobile control.</li>
            <li>🛒 Online Agri-Marketplaces connecting farmers to global buyers.</li>
            <li>🌱 Vertical & hydroponic farming for urban agriculture.</li>
          </ul>
        </div>
      </div>

      {/* Motivational Quote */}
      <div className="quote-section">
        <h3>🌻 "The farmer is the only man in our economy who buys everything at retail, sells everything at wholesale, and pays the freight both ways." – John F. Kennedy</h3>
      </div>

    </div>
  );
}

export default FarmersKnowledgeCenter;
