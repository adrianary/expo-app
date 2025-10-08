import axios from "axios";

const MOVIE_URL = "https://api.tvmaze.com/";

export const movie_api = axios.create({
  baseURL: MOVIE_URL,
  timeout: 5000,
});

