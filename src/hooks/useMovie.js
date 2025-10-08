import React, { useEffect, useState } from "react";
import { api, movie_api } from "../api/api";

const useMovie = (limit = 20) => {
  const [movie, setmovie] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        setLoading(true);
        const response = await movie_api.get(`/movie?limit=${limit}`);
        setMovie(response.data.results);
      } catch (error) {
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovie();
  }, [limit]);

  return { movie, loading, error };
};

export default useMovie;