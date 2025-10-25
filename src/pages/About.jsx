import React, { useState } from "react";
import countriesData from "../api/Country.json";

const About = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCountries = countriesData.filter((country) =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="about-page">
      <h1 className="page-title">Countries Overview</h1>

      <input
        type="text"
        placeholder="Search countries..."
        className="search-input"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="countries-grid">
        {filteredCountries.length > 0 ? (
          filteredCountries.map((country, index) => (
            <div key={index} className="country-card">
              <img
                src={country.flag}
                alt={`${country.name} flag`}
                className="country-flag"
              />
              <h2 className="country-name">{country.name}</h2>
              <p><strong>Capital:</strong> {country.capital}</p>
              <p><strong>Population:</strong> {country.population}</p>
              <p><strong>GDP:</strong> {country.gdp}</p>
              <p className="quote">"{country.quote}"</p>
            </div>
          ))
        ) : (
          <p>No countries match your search.</p>
        )}
      </div>
    </div>
  );
};

export default About;
