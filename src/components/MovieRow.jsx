import React, { useEffect, useState } from 'react'

const MovieRow = ({title, movies}) => {

  return (
    <div className='px-8 mt-8'>
      <h2 className="text-white text-xl font-semibold mb-4">
        {title}
      </h2>

      <div className="flex gap-3 overflow-x-auto scrollbar-hide p-4">
        {movies.map((item, index) => (
          <img 
            key={item.id}
            src={`https://image.tmdb.org/t/p/w500${item.poster_path}`} 
            alt={item.title} 
            className="w-[180px] rounded-lg hover:scale-110 transition-all duration-300 cursor-pointer"
            />
        ))}
      </div>
    </div>
  )
}

export default MovieRow