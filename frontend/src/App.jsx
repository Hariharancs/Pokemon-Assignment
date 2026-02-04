import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { PokemonProvider } from './context/PokemonContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import PokemonList from './components/PokemonList';
import Toast from './components/Toast';

function App() {
  return (
    <PokemonProvider>
      <BrowserRouter>
        <Navbar />
        <Toast />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pokemon/:pageId" element={<PokemonList />} />
        </Routes>
      </BrowserRouter>
    </PokemonProvider>
  );
}

export default App;