import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePokemonData } from '../context/PokemonContext';
import PokemonCard from '../components/PokemonCard';
import api from '../services/api';
import './PokemonList.css';

export default function PokemonList() {
  const { pageId } = useParams();
  const navigate = useNavigate();
  const { cache, setCache, setLastPage, triggerError } = usePokemonData();
  
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [jumpValue, setJumpValue] = useState("");

  const page = parseInt(pageId) || 1;

  useEffect(() => {
    setLastPage(page); // Save for persistence
    const fetchData = async () => {
      if (cache[page]) return setList(cache[page]);
      
      setLoading(true);
      try {
        const res = await api.get(`/pokemon?page=${page}`);
        setList(res.data.data);
        setCache(prev => ({ ...prev, [page]: res.data.data }));
      } catch (e) {
        setList([]);
        triggerError(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [page, cache, setCache, setLastPage]);

  const handleJump = (e) => {
    if (e.key === 'Enter' && jumpValue) {
      navigate(`/pokemon/${jumpValue}`);
      setJumpValue("");
    }
  };

  return (
    <div className="pokemon-page">
      <h2 className="page-title">PAGE {page}</h2>

      <div className="content-area">
        {loading ? (
          <div className="status-msg">Loading Pokémon...</div>
        ) : list.length > 0 ? (
          <div className="responsive-grid">
            {list.map(p => <PokemonCard key={p.name} name={p.name} />)}
          </div>
        ) : (
          <div className="no-data">
            <h1>No Pokémon Found</h1>
            <button className="btn-start" onClick={() => navigate('/pokemon/1')}>Back to Page 1</button>
          </div>
        )}
      </div>

      <div className="pagination-bar">
        {page > 1 && (
          <button className="nav-btn" onClick={() => navigate(`/pokemon/${page - 1}`)}>Previous</button>
        )}
        
        <input 
          type="number" 
          className="jump-input"
          placeholder="Go to page..."
          value={jumpValue}
          onKeyDown={(e) => ["e", "E", "+", "-", ".", "0"].includes(e.key) && e.preventDefault()}
          onChange={(e) => setJumpValue(e.target.value)}
          onKeyUp={handleJump}
        />

        <button className="nav-btn" onClick={() => navigate(`/pokemon/${page + 1}`)}>Next</button>
      </div>
    </div>
  );
}