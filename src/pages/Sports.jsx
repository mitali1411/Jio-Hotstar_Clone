import React from 'react'
import Banner from '../components/Banner';

const Sports = () => {
    const sports = [
        {
            name: "Cricket World Cup",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYEL-q_uN-JqnSeKPLU6u5nPHy89g_rmo7Cw&s"
        },
        {
            name: "Football League",
            img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXt2qvDNNZAV8Zd6F5RDGgXCfo4nSYpGUSjw&s"
        },
        {
            name: "Tennis Championship",
            img: "https://static.independent.co.uk/2025/09/22/05/22-a05564e6a2b64683832813f3ff62b207.jpg"
        }
    ];

  return (
    <div className="bg-[#040714] min-h-screen p-8 text-white">
    <Banner/>
      <h1 className="text-2xl mb-6">Sports</h1>

      <div className="grid grid-cols-3 gap-5">

        {sports.map((item, index) => (

          <div key={index} className="cursor-pointer">

            <img
              src={item.img}
              className="w-2xl rounded-lg hover:scale-105 transition"
            />

            <p className="mt-2">{item.name}</p>

          </div>

        ))}

      </div>

    </div>
  )
}

export default Sports