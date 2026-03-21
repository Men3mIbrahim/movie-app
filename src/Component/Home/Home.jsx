import React, { useEffect, useState } from 'react'
import Axios from 'axios'
import MediaItem from '../MediaItem/MediaItem'

export default function Home() {

  const [trendingMovies, setTrendingMovies] = useState([])
  const [trendingTv, setTrendingTv] = useState([])
  const [trendingPerson, setTrendingPerson] = useState([])

  async function getTrending(mediaType,func) {
    let { data } = await Axios.get(
      `https://api.themoviedb.org/3/trending/${mediaType}/day?api_key=a00f2153c5c37a7d0fca3a6b9a37185f`
    );
    func(data.results)
    
  }

  useEffect(() => {
    getTrending('movie',setTrendingMovies);
    getTrending('tv',setTrendingTv);
    getTrending('person',setTrendingPerson);
  }, [])

  return (
    <>
      <div className="row justify-content-center align-items-center">
        <div className="col-md-4 d-flex align-items-center">
          <div >
            <div className=" w-25 mb-3"></div>
          <h2 className='h3'>Trending <br/> Movies <br/> To Watch Right Now</h2>
          <p className=' py-2'>Most Watched Movies by Days</p>
          <div className=" w-100 mt-3"></div>
          </div>
        </div>
        
        {
          trendingMovies.length > 0
            ? trendingMovies.slice(0,10).map((movie, index) => 
              <MediaItem movie={movie} key={index}/>
            )
            : <i className='fas fa-spinner fa-spin fa-4x text-center'></i>
        }
      </div>


      <div className="row py-5  justify-content-center align-items-center">
        <div className="col-md-4 d-flex align-items-center">
          <div >
            <div className=" w-25 mb-3"></div>
          <h2 className='h3'>Trending <br/> Tv <br/> To Watch Right Now</h2>
          <p className=' py-2'>Most Watched TV by Days</p>
          <div className=" w-100 mt-3"></div>
          </div>
        </div>
        
        {
          trendingTv.length > 0
            ? trendingTv.slice(0,10).map((movie, index) => 
              <MediaItem movie={movie} key={index}/>
            )
            : <i className='fas fa-spinner fa-spin fa-4x text-center'></i>
        }
      </div>


      <div className="row py-5  justify-content-center align-items-center">
        <div className="col-md-4 d-flex align-items-center">
          <div >
            <div className=" w-25 mb-3"></div>
          <h2 className='h3'>Trending <br/> Stars <br/> To Watch Right Now</h2>
          <p className=' py-2'>Most Watched Starts by Days</p>
          <div className=" w-100 mt-3"></div>
          </div>
        </div>
        
        {
          trendingPerson.length > 0
            ? trendingPerson.slice(0,10).map((movie, index) => 
              <MediaItem movie={movie} key={index}/>
            )
            : <i className='fas fa-spinner fa-spin fa-4x text-center'></i>
        }
      </div>
    </>
  )
}
