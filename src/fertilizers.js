import React from "react";
import "./fertilizers.css";

function Fertilizers() {
  return (
    <div className="container">
      <h1 className="main-title">🌱 Fertilizers & Pesticides in Agriculture</h1>
      <p className="intro-text">
        Fertilizers and pesticides play a crucial role in modern agriculture.
        They boost crop productivity, protect plants from pests, and help ensure
        food security. However, proper usage is essential for maintaining soil
        fertility, farmer safety, and environmental balance.
      </p>

      {/* Fertilizers Section */}
      <div className="section">
        <h2 className="section-title">🌾 Fertilizers</h2>
        <p>
          Fertilizers are chemical or natural substances added to the soil to
          supply essential nutrients for plant growth. They help improve yield,
          but excessive use may harm soil health.
        </p>

        <div className="card-grid">
          <div className="card-grid">
  {/* 1. Nitrogen Fertilizers */}
  <div className="card">
    <h3>Nitrogen Fertilizers</h3>
    <p>Boosts leafy growth. Examples: <strong>Urea, Ammonium Nitrate</strong>.</p>
    <p><b>Uses:</b> Ideal for cereal crops like wheat, rice, and maize.</p>
  </div>

  {/* 2. Phosphorus Fertilizers */}
  <div className="card">
    <h3>Phosphorus Fertilizers</h3>
    <p>Helps root development & flowering. Example: <strong>Superphosphate</strong>.</p>
    <p><b>Uses:</b> Applied in legumes, pulses, and oilseeds.</p>
  </div>

  {/* 3. Potassium Fertilizers */}
  <div className="card">
    <h3>Potassium Fertilizers</h3>
    <p>Improves disease resistance & water regulation. Example: <strong>Muriate of Potash</strong>.</p>
    <p><b>Uses:</b> Crucial for sugarcane, potatoes, and fruits.</p>
  </div>

  {/* 4. Organic Fertilizers */}
  <div className="card">
    <h3>Organic Fertilizers</h3>
    <p>Manure & compost improve soil health naturally.</p>
    <p><b>Uses:</b> Suitable for all crops; improves soil structure.</p>
  </div>

  {/* 5. Biofertilizers */}
  <div className="card">
    <h3>Biofertilizers</h3>
    <p>Living microbes like <strong>Rhizobium, Azotobacter</strong> that fix nitrogen.</p>
    <p><b>Uses:</b> Effective in rice, legumes, and vegetable farming.</p>
  </div>

  {/* 6. Green Manure */}
  <div className="card">
    <h3>Green Manure</h3>
    <p>Plants like <strong>Sunn hemp, Sesbania</strong> plowed back into soil to improve fertility.</p>
    <p><b>Uses:</b> Increases organic matter & soil nitrogen.</p>
  </div>

  {/* 7. Micronutrient Fertilizers */}
  <div className="card">
    <h3>Micronutrient Fertilizers</h3>
    <p>Supply trace minerals like <strong>Zinc, Iron, Manganese</strong>.</p>
    <p><b>Uses:</b> Prevents deficiency diseases in fruits & vegetables.</p>
  </div>

  {/* 8. Liquid Fertilizers */}
  <div className="card">
    <h3>Liquid Fertilizers</h3>
    <p>Quick-absorbing nutrients. Examples: <strong>Liquid NPK, Foliar Sprays</strong>.</p>
    <p><b>Uses:</b> Fast-acting, sprayed on leaves for immediate results.</p>
  </div>

  {/* 9. Slow-Release Fertilizers */}
  <div className="card">
    <h3>Slow-Release Fertilizers</h3>
    <p>Release nutrients gradually. Example: <strong>Coated Urea</strong>.</p>
    <p><b>Uses:</b> Reduces leaching, ensures steady plant nutrition.</p>
  </div>

  {/* 10. Calcium Fertilizers */}
  <div className="card">
    <h3>Calcium Fertilizers</h3>
    <p>Prevent calcium deficiency. Examples: <strong>Gypsum, Calcium Nitrate</strong>.</p>
    <p><b>Uses:</b> Essential for groundnut, tomato, and fruits.</p>
  </div>

  {/* 11. Magnesium Fertilizers */}
  <div className="card">
    <h3>Magnesium Fertilizers</h3>
    <p>Supports photosynthesis. Example: <strong>Magnesium Sulfate</strong>.</p>
    <p><b>Uses:</b> Used in leafy vegetables & citrus fruits.</p>
  </div>

  {/* 12. Sulfur Fertilizers */}
  <div className="card">
    <h3>Sulfur Fertilizers</h3>
    <p>Essential for oilseed crops. Example: <strong>Ammonium Sulfate</strong>.</p>
    <p><b>Uses:</b> Improves mustard, onion, and garlic yields.</p>
  </div>

  {/* 13. Iron Fertilizers */}
  <div className="card">
    <h3>Iron Fertilizers</h3>
    <p>Corrects chlorosis (yellowing leaves). Example: <strong>Ferrous Sulfate</strong>.</p>
    <p><b>Uses:</b> Used in rice, maize, and horticultural crops.</p>
  </div>

  {/* 14. Zinc Fertilizers */}
  <div className="card">
    <h3>Zinc Fertilizers</h3>
    <p>Corrects zinc deficiency. Example: <strong>Zinc Sulfate</strong>.</p>
    <p><b>Uses:</b> Applied in rice, maize, and wheat fields.</p>
  </div>

  {/* 15. Boron Fertilizers */}
  <div className="card">
    <h3>Boron Fertilizers</h3>
    <p>Boosts fruit & seed development. Example: <strong>Borax</strong>.</p>
    <p><b>Uses:</b> Vital for fruits, groundnut, and cotton.</p>
  </div>

  {/* 16. Copper Fertilizers */}
  <div className="card">
    <h3>Copper Fertilizers</h3>
    <p>Prevents stunted growth. Example: <strong>Copper Sulfate</strong>.</p>
    <p><b>Uses:</b> Used in cereals, vegetables, and fruits.</p>
  </div>

  {/* 17. Manganese Fertilizers */}
  <div className="card">
    <h3>Manganese Fertilizers</h3>
    <p>Improves photosynthesis efficiency. Example: <strong>Manganese Sulfate</strong>.</p>
    <p><b>Uses:</b> Applied in soybean, potato, and citrus crops.</p>
  </div>

  {/* 18. Vermicompost */}
  <div className="card">
    <h3>Vermicompost</h3>
    <p>Produced using earthworms. Rich in organic matter.</p>
    <p><b>Uses:</b> Improves soil fertility for vegetables & fruits.</p>
  </div>

  {/* 19. Seaweed Fertilizers */}
  <div className="card">
    <h3>Seaweed Fertilizers</h3>
    <p>Organic fertilizer made from marine algae.</p>
    <p><b>Uses:</b> Enhances growth in vegetables, fruits, and flowers.</p>
  </div>

  {/* 20. Silicon Fertilizers */}
  <div className="card">
    <h3>Silicon Fertilizers</h3>
    <p>Strengthens plant cell walls. Example: <strong>Calcium Silicate</strong>.</p>
    <p><b>Uses:</b> Improves rice, sugarcane, and wheat yield.</p>
  </div>
</div>

        </div>
      </div>

      {/* Pesticides Section */}
      <div className="section">
        <h2 className="section-title">🐛 Pesticides</h2>
        <p>
          Pesticides are substances used to kill or control pests like insects,
          weeds, and fungi that harm crops. They can be chemical-based or
          bio-based, with varying effectiveness.
        </p>

        <div className="card-grid">
          <div className="card">
            <h3>Insecticides</h3>
            <p>
              Controls harmful insects. Examples: <strong>Malathion, Neem Oil</strong>.
            </p>
            <p>
              <b>Uses:</b> Protects cereals, fruits, and vegetables from insect
              damage.
            </p>
            <p>
              <b>Spray Capacity:</b> 200–250 liters per acre (Knapsack pump).
            </p>
          </div>

          <div className="card">
            <h3>Herbicides</h3>
            <p>
              Used to kill weeds. Example: <strong>Glyphosate</strong>.
            </p>
            <p>
              <b>Uses:</b> Effective in rice, wheat, maize, and sugarcane fields.
            </p>
            <p>
              <b>Spray Capacity:</b> 150–200 liters per acre.
            </p>
          </div>

          <div className="card">
            <h3>Fungicides</h3>
            <p>
              Prevents fungal diseases. Examples:{" "}
              <strong>Copper Sulfate, Mancozeb</strong>.
            </p>
            <p>
              <b>Uses:</b> Protects grapes, potatoes, and tomatoes.
            </p>
            <p>
              <b>Spray Capacity:</b> 250–300 liters per acre.
            </p>
          </div>

          <div className="card">
            <h3>Biopesticides</h3>
            <p>
              Eco-friendly, made from natural sources like{" "}
              <strong>Neem, Bacteria, Fungi</strong>.
            </p>
            <p>
              <b>Uses:</b> Safe for vegetables, fruits, and organic farming.
            </p>
            <p>
              <b>Spray Capacity:</b> 200 liters per acre.
            </p>
          </div>

          <div className="card">
            <h3>Rodenticides</h3>
            <p>
              Control rodents (rats, mice). Examples:{" "}
              <strong>Zinc Phosphide, Bromadiolone</strong>.
            </p>
            <p>
              <b>Uses:</b> Applied in paddy storage and field bunds.
            </p>
            <p>
              <b>Application:</b> Used as baits, not sprays.
            </p>
          </div>

          <div className="card">
            <h3>Nematicides</h3>
            <p>
              Destroy harmful nematodes. Examples:{" "}
              <strong>Carbofuran, Aldicarb</strong>.
            </p>
            <p>
              <b>Uses:</b> Protects banana, potato, and tomato crops.
            </p>
            <p>
              <b>Soil Application:</b> 5–10 kg per acre (granules).
            </p>
          </div>

          <div className="card">
            <h3>Bactericides</h3>
            <p>
              Prevent bacterial infections. Examples:{" "}
              <strong>Streptomycin, Copper Hydroxide</strong>.
            </p>
            <p>
              <b>Uses:</b> Protects citrus, pomegranate, and tomato crops.
            </p>
            <p>
              <b>Spray Capacity:</b> 200 liters per acre.
            </p>
          </div>

          <div className="card">
            <h3>Fumigants</h3>
            <p>
              Gas-form pesticides. Examples:{" "}
              <strong>Methyl Bromide, Phosphine</strong>.
            </p>
            <p>
              <b>Uses:</b> Protects stored grains, soil sterilization.
            </p>
            <p>
              <b>Application:</b> Done in sealed spaces only.
            </p>
          </div>

          <div className="card">
            <h3>Acaricides</h3>
            <p>
              Kill mites & ticks. Examples:{" "}
              <strong>Dicofol, Abamectin</strong>.
            </p>
            <p>
              <b>Uses:</b> Protects cotton, tea, and vegetable crops.
            </p>
          </div>

          <div className="card">
            <h3>Molluscicides</h3>
            <p>
              Kill snails & slugs. Examples:{" "}
              <strong>Metaldehyde, Copper Sulfate</strong>.
            </p>
            <p>
              <b>Uses:</b> Prevents snail attack in paddy fields.
            </p>
          </div>

          <div className="card">
            <h3>Plant Growth Regulators (PGRs)</h3>
            <p>
              Not true pesticides but regulate growth. Examples:{" "}
              <strong>Gibberellins, Auxins</strong>.
            </p>
            <p>
              <b>Uses:</b> Promote fruit setting, delay ripening, induce rooting.
            </p>
          </div>

          <div className="card">
            <h3>Plant Activators</h3>
            <p>
              Boost plant defense systems. Examples:{" "}
              <strong>Salicylic Acid, Chitosan</strong>.
            </p>
            <p>
              <b>Uses:</b> Enhances resistance against pests & pathogens.
            </p>
          </div>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="section">
        <h2 className="section-title">📊 Fertilizers vs Pesticides</h2>
        <table className="comparison-table">
          <thead>
            <tr>
              <th>Aspect</th>
              <th>Fertilizers</th>
              <th>Pesticides</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Purpose</td>
              <td>Provide nutrients to plants for growth</td>
              <td>Protect crops from pests, weeds, fungi, diseases</td>
            </tr>
            <tr>
              <td>Types</td>
              <td>Nitrogen, Phosphorus, Potassium, Organic, Bio, Micro, Liquid, Slow-Release</td>
              <td>Insecticides, Fungicides, Herbicides, Rodenticides, Nematicides, Acaricides, Biopesticides</td>
            </tr>
            <tr>
              <td>Advantages</td>
              <td>Boosts yield, improves plant growth</td>
              <td>Prevents crop loss, increases productivity</td>
            </tr>
            <tr>
              <td>Disadvantages</td>
              <td>Overuse harms soil & water, reduces biodiversity</td>
              <td>Can be toxic to humans, animals, environment</td>
            </tr>
            <tr>
              <td>Examples</td>
              <td>Urea, Compost, NPK, Green Manure, Micronutrient Mix</td>
              <td>Neem Oil, Glyphosate, Copper Sulfate, Malathion, Abamectin</td>
            </tr>
            <tr>
              <td>Application Method</td>
              <td>Soil application, foliar spray, fertigation</td>
              <td>Spraying, soil treatment, fumigation, baiting</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Safety Tips */}
      <div className="tips">
        <h2>✅ Safe Usage Tips</h2>
        <ul>
          <li>Always follow recommended doses and instructions.</li>
          <li>Wear gloves and protective clothing while spraying chemicals.</li>
          <li>Prefer organic and bio-based alternatives where possible.</li>
          <li>Do not overuse fertilizers—it harms soil in the long run.</li>
          <li>Store fertilizers and pesticides away from children and animals.</li>
          <li>Wash fruits and vegetables thoroughly before consumption.</li>
        </ul>
      </div>
    </div>
  );
}

export default Fertilizers;
