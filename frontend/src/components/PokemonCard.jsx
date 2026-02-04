// src/components/PokemonCard.jsx
import React, { useState, useEffect } from 'react';
import api from '../services/api';
import './PokemonCard.css';

const PokemonCard = React.memo(({ name }) => {
  const [details, setDetails] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    api.get(`/pokemon/${name}`)
      .then(res => setDetails(res.data))
      .catch(() => setError(true));
  }, [name]);

  if (error) return (
    <div className="pokemon-card error-card">
      <div className="empty-sprite">?</div>
      <h3 className="pokemon-name">{name}</h3>
      <p className="error-text">Details Unavailable</p>
    </div>
  );

  if (!details) return <div className="card-skeleton" />;

  return (
    <div className="pokemon-card">
      <div className="card-header"><span className="type-badge">{details.type}</span></div>
      <img className="pokemon-sprite" src={details.sprite} alt={name} />
      <h3 className="pokemon-name">{details.name}</h3>
      <div className="moves-section">
        <div className="moves-grid">
          {details.moves.slice(0, 5).map((m, i) => (
            <span key={i} className="move-pill">{m}</span>
          ))}
        </div>
      </div>
    </div>
  );
});

export default PokemonCard;