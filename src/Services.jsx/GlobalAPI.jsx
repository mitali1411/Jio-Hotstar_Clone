import axios from 'axios';

    const BASE_URL = "https://api.themoviedb.org/3"
    const API_KEY = 'e98c1f69b2bf3cdbf552e9aed0e2195b'

    const getTrending = () => {
        return axios.get(`${BASE_URL}/trending/all/day?api_key=${API_KEY}`);
    };

    const getPopularMovies = () => {
        return axios.get(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
    }

    const getTVShows = () => {
        return axios.get(`${BASE_URL}/tv/popular?api_key=${API_KEY}`)
    }

    const getTopRated = () => {
    return axios.get(`${BASE_URL}/movie/top_rated?api_key=${API_KEY}`);
    }

export default {
    getTrending,
    getPopularMovies,
    getTVShows,
    getTopRated, 
}