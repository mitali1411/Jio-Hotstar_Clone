import React from 'react'
import Banner from '../components/Banner';

const Category = () => {
    
    const genres = [
        "Action",
        "Comedy",
        "Drama",
        "Animation",
        "Crime",
        "Kids",
        "Romance",
        "Documentary"
  ];

  return (
   <div className="bg-[#040714] min-h-screen text-white p-10">
    <Banner/>
      <h1 className="text-2xl mb-6">Categories</h1>

      <div className="grid grid-cols-4 gap-5">

        {genres.map((item, index) => (
          <div
            key={index}
            className="bg-gray-800 p-6 rounded-lg text-center hover:bg-gray-700 cursor-pointer"
          >
            {item}
          </div>
        ))}

      </div>

    </div>
  )
}

export default Category