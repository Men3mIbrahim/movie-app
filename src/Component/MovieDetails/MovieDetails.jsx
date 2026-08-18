import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import './MovieDetails.css'

export default function MovieDetails() {
  const [itemDetails, setItemDetails] = useState({})
  const [similar, setSimilar] = useState([])
  const [cast, setCast] = useState([])
  const [trailer, setTrailer] = useState(null)
  const [loading, setLoading] = useState(true)

  const { id, media_type } = useParams()

  const API_KEY = 'a00f2153c5c37a7d0fca3a6b9a37185f'

  async function getDetails() {
    try {
      const [detailsRes, similarRes, creditsRes, videosRes] =
        await Promise.all([
          axios.get(
            `https://api.themoviedb.org/3/${media_type}/${id}?api_key=${API_KEY}`
          ),
          axios.get(
            `https://api.themoviedb.org/3/${media_type}/${id}/similar?api_key=${API_KEY}`
          ),
          axios.get(
            `https://api.themoviedb.org/3/${media_type}/${id}/credits?api_key=${API_KEY}`
          ),
          axios.get(
            `https://api.themoviedb.org/3/${media_type}/${id}/videos?api_key=${API_KEY}`
          )
        ])

      setItemDetails(detailsRes.data)
      setSimilar(similarRes.data.results || [])
      setCast(creditsRes.data.cast?.slice(0, 15) || [])

      const trailerVideo = videosRes.data.results?.find(
        (video) =>
          video.site === 'YouTube' &&
          video.type === 'Trailer' &&
          video.official
      ) || videosRes.data.results?.find(
        (video) =>
          video.site === 'YouTube' &&
          video.type === 'Trailer'
      )

      setTrailer(trailerVideo || null)
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    setLoading(true)
    getDetails()
  }, [id, media_type])

  if (loading) {
    return (
      <div className="details-loading">
        <i className="fas fa-spinner fa-spin"></i>
      </div>
    )
  }

  const title = itemDetails.title || itemDetails.name
  const releaseDate =
    itemDetails.release_date || itemDetails.first_air_date

  const poster = itemDetails.poster_path
    ? `https://image.tmdb.org/t/p/w500${itemDetails.poster_path}`
    : 'https://via.placeholder.com/500x750?text=No+Image'

  const backdrop = itemDetails.backdrop_path
    ? `https://image.tmdb.org/t/p/original${itemDetails.backdrop_path}`
    : poster

  return (
    <div className="movie-details-page">

      {/* HERO */}

      <section
        className="details-hero"
        style={{
          backgroundImage: `
            linear-gradient(
              to right,
              rgba(15,15,15,.98),
              rgba(15,15,15,.8),
              rgba(15,15,15,.95)
            ),
            url(${backdrop})
          `
        }}
      >
        <div className="details-container">
          <div className="row align-items-center">

            <motion.div
              className="col-md-4 col-lg-3"
              initial={{ opacity: 0, x: -80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: .7 }}
            >
              <motion.img
                src={poster}
                alt={title}
                className="details-poster"
                whileHover={{ scale: 1.03 }}
              />
            </motion.div>

            <motion.div
              className="col-md-8 col-lg-9"
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: .7 }}
            >
              <div className="details-info">

                <span className="details-type">
                  {media_type === 'tv' ? 'TV SHOW' : 'MOVIE'}
                </span>

                <h1>{title}</h1>

                {itemDetails.tagline && (
                  <p className="tagline">
                    "{itemDetails.tagline}"
                  </p>
                )}

                <div className="rating">
                  <i className="fa-solid fa-star"></i>

                  <span>
                    {itemDetails.vote_average
                      ? itemDetails.vote_average.toFixed(1)
                      : 'N/A'}
                  </span>

                  <small>
                    ({itemDetails.vote_count || 0} votes)
                  </small>
                </div>

                {itemDetails.genres?.length > 0 && (
                  <div className="genres">
                    {itemDetails.genres.map((genre) => (
                      <span key={genre.id}>
                        {genre.name}
                      </span>
                    ))}
                  </div>
                )}

                <p className="overview">
                  {itemDetails.overview ||
                    'No overview available.'}
                </p>

                <div className="extra-details">

                  <div>
                    <span>Release Date</span>
                    <strong>{releaseDate || 'N/A'}</strong>
                  </div>

                  {itemDetails.runtime && (
                    <div>
                      <span>Runtime</span>
                      <strong>{itemDetails.runtime} min</strong>
                    </div>
                  )}

                  {itemDetails.number_of_seasons && (
                    <div>
                      <span>Seasons</span>
                      <strong>
                        {itemDetails.number_of_seasons}
                      </strong>
                    </div>
                  )}

                  {itemDetails.status && (
                    <div>
                      <span>Status</span>
                      <strong>{itemDetails.status}</strong>
                    </div>
                  )}

                </div>

              </div>
            </motion.div>

          </div>
        </div>
      </section>


      {/* TRAILER */}

      {trailer && (
        <motion.section
          className="trailer-section"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="details-section-title">
            <div className="section-line"></div>
            <h2>Official <span>Trailer</span></h2>
          </div>

          <div className="trailer-container">
            <iframe
              src={`https://www.youtube.com/embed/${trailer.key}`}
              title={`${title} Trailer`}
              allowFullScreen
            ></iframe>
          </div>
        </motion.section>
      )}


      {/* CAST */}

      {cast.length > 0 && (
        <motion.section
          className="cast-section"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="details-section-title">
            <div className="section-line"></div>
            <h2>Top <span>Cast</span></h2>
          </div>

          <Swiper
            modules={[Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
            spaceBetween={20}
            slidesPerView={2}
            breakpoints={{
              576: { slidesPerView: 3 },
              768: { slidesPerView: 4 },
              992: { slidesPerView: 5 },
              1200: { slidesPerView: 6 }
            }}
            className="cast-swiper"
          >
            {cast.map((actor) => {

              const actorImage = actor.profile_path
                ? `https://image.tmdb.org/t/p/w500${actor.profile_path}`
                : 'https://via.placeholder.com/500x750?text=No+Image'

              return (
                <SwiperSlide key={actor.id}>
                  <motion.div
                    className="cast-card"
                    whileHover={{ y: -8 }}
                  >
                    <img
                      src={actorImage}
                      alt={actor.name}
                    />

                    <h3>{actor.name}</h3>

                    <p>{actor.character}</p>
                  </motion.div>
                </SwiperSlide>
              )
            })}
          </Swiper>
        </motion.section>
      )}


      {/* SIMILAR */}

      {similar.length > 0 && (
        <motion.section
          className="similar-section"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="details-section-title">
            <div className="section-line"></div>

            <h2>
              Similar
              <span>
                {media_type === 'tv'
                  ? ' TV Shows'
                  : ' Movies'}
              </span>
            </h2>
          </div>

          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={20}
            slidesPerView={2}
            navigation
            pagination={{ clickable: true }}
            breakpoints={{
              576: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              992: { slidesPerView: 4 },
              1200: { slidesPerView: 5 }
            }}
            className="similar-swiper"
          >
            {similar.slice(0, 10).map((movie) => {

              const movieImage = movie.poster_path
                ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                : 'https://via.placeholder.com/500x750?text=No+Image'

              const movieTitle =
                movie.title || movie.name

              return (
                <SwiperSlide key={movie.id}>

                  <Link
                    to={`/movieDetails/${media_type}/${movie.id}`}
                    className="similar-link"
                  >
                    <motion.div
                      className="similar-card"
                      whileHover={{
                        y: -10,
                        scale: 1.03
                      }}
                    >
                      <div className="similar-image-wrapper">

                        <img
                          src={movieImage}
                          alt={movieTitle}
                        />

                        <div className="similar-overlay">
                          <div className="similar-play">
                            <i className="fa-solid fa-play"></i>
                          </div>
                        </div>

                        {movie.vote_average > 0 && (
                          <div className="similar-rating">
                            <i className="fa-solid fa-star"></i>
                            {movie.vote_average.toFixed(1)}
                          </div>
                        )}

                      </div>

                      <h3>{movieTitle}</h3>
                    </motion.div>
                  </Link>

                </SwiperSlide>
              )
            })}
          </Swiper>
        </motion.section>
      )}

    </div>
  )
}