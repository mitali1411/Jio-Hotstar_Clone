import React, { useEffect, useState } from 'react'
import MovieRow from '../components/MovieRow'
import GlobalAPI from '../Services.jsx/GlobalAPI'
import Banner from '../components/Banner'

const Home = () => {
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [tv, setTv] = useState([]);
    
    useEffect(()=> {
        GlobalAPI.getTrending().then(res=>{
        setTrending(res.data.results);
    });

        GlobalAPI.getPopularMovies().then(res=>{
        setPopular(res.data.results);
    });

        GlobalAPI.getTVShows().then(res=>{
        setTv(res.data.results);
    });
    }, []);

  return (
     <div className="bg-[#040714] min-h-screen">
      <Banner/>

      <MovieRow title="Trending" movies={trending}/>
      <MovieRow title="Popular Movies" movies={popular}/>
      <MovieRow title="TV Shows" movies={tv}/>

    </div>
  )
}

export default Home