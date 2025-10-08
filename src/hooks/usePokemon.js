import { useEffect, useState } from "react";

export default function usePokemon(limit = 20) {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPokemons = async () => {
      try {
        const response = await fetch(
          `https://pokeapi.co/api/v2/pokemon?limit=${limit}`
        );
        const data = await response.json();
        setPokemons(data.results); // cada pokemon tiene { name, url }
      } catch (error) {
        console.error("Error cargando Pokémons:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemons();
  }, [limit]);

  return { pokemons, loading };
}
