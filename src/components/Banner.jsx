import React, { useEffect, useState } from 'react'
import GlobalAPI from '../Services.jsx/GlobalAPI';

const Banner = () => {
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        GlobalAPI.getTrending().then((res) => {
        setMovies(res.data.results);
        });
    }, []);

  return (
    <div className="p-5">
      <img
        src={`https://image.tmdb.org/t/p/original${movies[0]?.backdrop_path}`}
        className="w-full h-[400px] object-cover rounded-xl"
      />
    </div>
  )
}

export default Banner