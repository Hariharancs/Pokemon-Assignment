import React, { createContext, useState, useContext, useMemo } from 'react';

const PokemonContext = createContext();

export const PokemonProvider = ({ children }) => {
  const [cache, setCache] = useState({}); 
  const [lastPage, setLastPage] = useState(1);
  const [error, setError] = useState(null);

  const triggerError = (msg) => {
    setError(msg);
    setTimeout(() => setError(null), 3000);
  };

  const value = useMemo(() => ({
    cache, setCache, lastPage, setLastPage, error, triggerError
  }), [cache, lastPage, error]);

  return <PokemonContext.Provider value={value}>{children}</PokemonContext.Provider>;
};

export const usePokemonData = () => useContext(PokemonContext);