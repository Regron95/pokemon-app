import { useState, useEffect } from "react";
import Pokemon from "./Pokemon";

function PokemonApplication() {
  const [lista, setLista] = useState([]);
  const [valdUrl, setValdUrl] = useState("");
  const [detaljer, setDetaljer] = useState(null);


 useEffect(() => {
  const fetchPokemons = async () => {
    try {
      const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
      const data = await res.json();
      setLista(data.results);
      } catch (err) {
        console.error("Fel vid hämtning av listan:", err);
      }
    };
    fetchPokemons();
  } , [] );

  const hamtaDetaljer = async () => {
    if (!valdUrl) return;
    try {
      const res = await fetch(valdUrl);
      const data = await res.json();
      setDetaljer(data);
    } catch (err) {
      console.error("Fel vid hämtning av detaljer:", err);
    }
  };

  return (
    <div className="app-container">
      <h1>Pokémon App</h1>

      <select value={valdUrl} onChange={(e) => setValdUrl(e.target.value)}>
        <option value="">Välj en Pokémon</option>
        {lista.map((pokemon) => (
          <option key={pokemon.name} value={pokemon.url}>
            {pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}
          </option>
        ))}
      </select>

      <button className="fetch-btn" onClick={hamtaDetaljer}>
        Hämta Pokémon
      </button>

      {detaljer && <Pokemon data={detaljer} />}
    </div>
  );
}

export default PokemonApplication;
