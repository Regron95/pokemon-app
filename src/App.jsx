import { Routes, Route, useNavigate } from "react-router-dom";
import PokemonApplication from "./Components/PokemonApplication";
import "./app.css";

function App() {
  const navigate = useNavigate();
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={
          <div>
            <h1>Välkommen!</h1>
            <button onClick={() => navigate("/pokemon")}>Start Pokémon App</button>
          </div>
          }
        />
        <Route path="/pokemon" element={<PokemonApplication />} />
      </Routes>
    </div>
  );
}

export default App;
