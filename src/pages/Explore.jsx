import React, { useEffect, useState } from 'react'
import GlobalAPI from '../Services.jsx/GlobalAPI';
import axios from 'axios';

const Explore = () => {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);

    const API_KEY = 'e98c1f69b2bf3cdbf552e9aed0e2195b'

    const handleSearch = async () => {
        const res = await axios.get(`https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}`);
        setResults(res.data.results)
    }

  return (
    <div className="bg-[#040714] min-h-screen text-white p-8">

      <h1 className="text-2xl mb-6">Search</h1>

      <input
        className="p-3 rounded bg-gray-800 w-[400px]"
        placeholder="Search movies or shows..."
        onChange={(e) => setQuery(e.target.value)}
      />

      <button
        onClick={handleSearch}
        className="ml-3 bg-blue-600 px-4 py-2 rounded"
      >
        Search
      </button>

      <div className="grid grid-cols-6 gap-5 mt-8">

        {results.map((item) => (

          <img
            key={item.id}
            src={`https://image.tmdb.org/t/p/w500${item.poster_path}`}
            className="rounded-lg hover:scale-110 transition"
          />

        ))}

      </div>

    </div>
  )
}

export default Explore