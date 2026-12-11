import React, { useEffect, useState } from 'react';
import { getPlaces } from '../services/api.js';
import PlaceCard from '../components/PlaceCard.jsx';

function PlaceList() {
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    getPlaces().then(res => setPlaces(res.data)).catch(console.error);
  }, []);

  return (
    <div>
      <h2>Tourist Places</h2>
      {places.map(place => (
        <PlaceCard key={place.id} place={place} />
      ))}
    </div>
  );
}

export default PlaceList;
