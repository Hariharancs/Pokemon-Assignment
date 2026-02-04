// frontend/src/components/Toast.jsx
import React from 'react';
import { usePokemonData } from '../context/PokemonContext';
import './Toast.css';

export default function Toast() {
  const { error } = usePokemonData();

  if (!error) return null;

  return (
    <div className="toast-container">
      <span className="toast-icon">⚠️</span>
      <span className="toast-message">{error}</span>
    </div>
  );
}