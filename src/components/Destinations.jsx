import React from "react";
import destinations from "../data/destinations";
import "./../App.css";

function Destinations() {
  return (
    <section className="destinations-section">
      <h2>Dream Destinations</h2>
      <div className="cards-container">
        {destinations.map((place, index) => (
          <div key={index} className="card">
            <h3>{place.name}</h3>
            <p><strong>Continent:</strong> {place.continent}</p>
            <p><strong>Main Attractions:</strong> {place.attraction}</p>
            <p className="why">{place.why}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Destinations;
