// src/pages/Home.jsx
import { useNavigate } from 'react-router-dom';
import { usePokemonData } from '../context/PokemonContext';
import './Home.css';

export default function Home() {
  const navigate = useNavigate();
  const { lastPage } = usePokemonData(); // Remembers where you were

  return (
    <div className="home-container">
      <div className="home-content">
        <h1 className="welcome-text">Welcome to the World of Pokémon!</h1>
        <button 
          className="btn-start-large" 
          onClick={() => navigate(`/pokemon/${lastPage || 1}`)}
        >
          Start
        </button>
      </div>
    </div>
  );
}

