// src/components/PlaceCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

function PlaceCard({ place }) {
  return (
    <div style={{border: '1px solid #ccc', padding: '1rem', margin: '0.5rem'}}>
      <h3>{place.name}</h3>
      <p>{place.description}</p>
      {place.image && <img src={place.image} alt={place.name} style={{maxWidth: '100%'}} />}
      <Link to={`/places/${place.id}`}>View Details</Link>
    </div>
  );
}

export default PlaceCard;
