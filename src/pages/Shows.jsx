import React, { useEffect, useState } from 'react'
import GlobalAPI from '../Services.jsx/GlobalAPI';
import Banner from '../components/Banner';

const Shows = () => {
  const [shows, setShows] = useState([]);

  useEffect(() => {
    GlobalAPI.getTVShows().then((res) => {
      setShows(res.data.results);
    });

  }, []);

  return (
    <div className="bg-[#040714] min-h-screen p-8 text-white">
    <Banner/>

      <h1 className="text-2xl mb-6">TV Shows</h1>

      <div className="grid grid-cols-6 gap-5">

        {shows.map((show) => (

          <img
            key={show.id}
            src={`https://image.tmdb.org/t/p/w500${show.poster_path}`}
            className="rounded-lg hover:scale-110 transition"
          />

        ))}

      </div>

    </div>
  )
}

export default Shows