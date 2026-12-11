// PlaceDetail.jsx - Show details of a place
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getPlace } from '../services/api.js';

function PlaceDetail() {
  const { id } = useParams();
  const [place, setPlace] = useState(null);

  useEffect(() => {
    getPlace(id).then(res => setPlace(res.data)).catch(console.error);
  }, [id]);

  if (!place) return <div>Loading...</div>;

  return (
    <div>
      <h2>{place.name}</h2>
      {place.image && <img src={place.image} alt={place.name} style={{maxWidth: '100%'}} />}
      <p>{place.description}</p>
    </div>
  );
}

export default PlaceDetail;
