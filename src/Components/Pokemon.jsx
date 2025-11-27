// Pokemon.jsx
function Pokemon({ data }) {
  const namn = data.name;
  const bild = data.sprites.other.home.front_default;
  const typer = data.types.map((t) => t.type.name).join(", ");
  const vikt = data.weight;
  const langd = data.height;

  return (
    <div className="pokemon-card">
      <h2>{namn}</h2>
      <img className="img" src={bild} alt={namn} />
      <p><strong>Typ(er):</strong> {typer}</p>
      <p><strong>Vikt:</strong> {vikt/10} kg </p>
      <p><strong>Längd:</strong> {langd*10} cm </p>
    </div>
  );
}

export default Pokemon;
