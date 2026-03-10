import React, { useEffect, useState } from 'react'
import GlobalAPI from '../Services.jsx/GlobalAPI';
import Banner from '../components/Banner';

const Movies = () => {
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        GlobalAPI.getPopularMovies().then((res) => {
        setMovies(res.data.results);
        });
  }, []);

  return (
     <div className="bg-[#040714] min-h-screen p-8 text-white">
    <Banner/>
      <h1 className="text-2xl mb-6">Movies</h1>

      <div className="grid grid-cols-6 gap-5">

        {movies.map((movie) => (

          <img
            key={movie.id}
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            className="rounded-lg hover:scale-110 transition"
          />

        ))}

      </div>

    </div>
  )
}

export default Movies