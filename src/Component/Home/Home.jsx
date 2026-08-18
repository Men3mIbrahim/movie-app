import React, { useEffect, useState } from 'react'
import Axios from 'axios'
import MediaItem from '../MediaItem/MediaItem'
import { motion } from 'framer-motion'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

import './Home.css'

export default function Home({
  addToFav,
  removeFromFav,
  favorites
}) {

  const [trendingMovies, setTrendingMovies] = useState([])
  const [trendingTv, setTrendingTv] = useState([])
  const [trendingPerson, setTrendingPerson] = useState([])

  async function getTrending(mediaType, func) {

    try {

      const { data } = await Axios.get(
        `https://api.themoviedb.org/3/trending/${mediaType}/day?api_key=a00f2153c5c37a7d0fca3a6b9a37185f`
      )

      func(data.results)

    } catch (error) {

      console.log(error)

    }
  }

  useEffect(() => {

    getTrending('movie', setTrendingMovies)
    getTrending('tv', setTrendingTv)
    getTrending('person', setTrendingPerson)

  }, [])

  const sectionVariants = {
    hidden: {
      opacity: 0,
      y: 60
    },

    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7
      }
    }
  }

  function renderSlider(data) {

    if (!data.length) {
      return (
        <div className="loading-container">
          <i className="fas fa-spinner fa-spin fa-3x"></i>
        </div>
      )
    }

    return (
      <Swiper
        modules={[
          Navigation,
          Pagination,
          Autoplay
        ]}
        spaceBetween={20}
        slidesPerView={2}
        navigation
        pagination={{
          clickable: true
        }}
        autoplay={{
          delay: 3500,
          disableOnInteraction: false
        }}
        breakpoints={{
          576: {
            slidesPerView: 2
          },

          768: {
            slidesPerView: 3
          },

          992: {
            slidesPerView: 4
          },

          1200: {
            slidesPerView: 5
          }
        }}
        className="trending-swiper"
      >

        {data.slice(0, 10).map((movie) => (

          <SwiperSlide key={movie.id}>

            <MediaItem
              addToFav={addToFav}
              removeFromFav={removeFromFav}
              isFav={favorites.some(
                (m) => m.id === movie.id
              )}
              movie={movie}
            />

          </SwiperSlide>

        ))}

      </Swiper>
    )
  }

  return (
    <div className="home-page">

      {/* MOVIES */}

      <motion.section
        className="trending-section"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.15
        }}
      >

        <div className="section-header">

          <div className="section-line"></div>

          <h2>
            Trending
            <br />
            <span>Movies</span>
            <br />
            To Watch Right Now
          </h2>

          <p>
            Most Watched Movies by Days
          </p>

        </div>

        {renderSlider(trendingMovies)}

      </motion.section>


      {/* TV */}

      <motion.section
        className="trending-section"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.15
        }}
      >

        <div className="section-header">

          <div className="section-line"></div>

          <h2>
            Trending
            <br />
            <span>TV Shows</span>
            <br />
            To Watch Right Now
          </h2>

          <p>
            Most Watched TV Shows by Days
          </p>

        </div>

        {renderSlider(trendingTv)}

      </motion.section>


      {/* PEOPLE */}

      <motion.section
        className="trending-section"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.15
        }}
      >

        <div className="section-header">

          <div className="section-line"></div>

          <h2>
            Trending
            <br />
            <span>Stars</span>
            <br />
            To Watch Right Now
          </h2>

          <p>
            Most Watched Stars by Days
          </p>

        </div>

        {renderSlider(trendingPerson)}

      </motion.section>

    </div>
  )
}