import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Catalog } from './routes/Catalog';
import { GameDetail } from './routes/GameDetail';
import { Player } from './routes/Player';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Catalog />} />
        <Route path="/jogo/:id" element={<GameDetail />} />
        <Route path="/jogar/:id" element={<Player />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
