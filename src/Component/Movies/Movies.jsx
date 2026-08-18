import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import MediaItem from '../MediaItem/MediaItem'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import './Movies.css'

export default function Movies({ addToFav, removeFromFav, favorites }) {
    const [popular, setPopular] = useState([])
    const [topRated, setTopRated] = useState([])
    const [upcoming, setUpcoming] = useState([])
    const [loading, setLoading] = useState(true)
    const [page, setPage] = useState(1)

    const API_KEY = 'a00f2153c5c37a7d0fca3a6b9a37185f'

    async function getMovies() {
        try {
            setLoading(true)

            const [popularRes, topRatedRes, upcomingRes] = await Promise.all([
                axios.get(
                    `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&page=${page}`
                ),
                axios.get(
                    `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&page=${page}`
                ),
                axios.get(
                    `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}&page=${page}`
                )
            ])

            setPopular(popularRes.data.results)
            setTopRated(topRatedRes.data.results)
            setUpcoming(upcomingRes.data.results)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getMovies()
    }, [page])

    function renderSlider(data) {
        return (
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
                className="movies-swiper"
            >
                {data.slice(0, 10).map((movie) => (
                    <SwiperSlide key={movie.id}>
                        <MediaItem
                            movie={{ ...movie, media_type: 'movie' }}
                            addToFav={addToFav}
                            removeFromFav={removeFromFav}
                            isFav={favorites.some((m) => m.id === movie.id)}
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
        )
    }

    if (loading) {
        return (
            <div className="movies-loading">
                <i className="fas fa-spinner fa-spin"></i>
            </div>
        )
    }

    return (
        <div className="movies-page">

            <motion.div
                className="movies-header"
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <div className="section-line"></div>
                <h1>Movies</h1>
                <p>Discover the most popular and highly rated movies</p>
            </motion.div>

            <section className="movies-section">
                <div className="section-title">
                    <h2>Popular <span>Movies</span></h2>
                    <p>What everyone is watching</p>
                </div>

                {renderSlider(popular)}
            </section>

            <section className="movies-section">
                <div className="section-title">
                    <h2>Top Rated <span>Movies</span></h2>
                    <p>The highest rated movies</p>
                </div>

                {renderSlider(topRated)}
            </section>

            <section className="movies-section">
                <div className="section-title">
                    <h2>Upcoming <span>Movies</span></h2>
                    <p>Movies coming soon</p>
                </div>

                {renderSlider(upcoming)}
            </section>

            <div className="movies-pagination">
                <button
                    disabled={page === 1}
                    onClick={() => setPage(page - 1)}
                >
                    <i className="fa-solid fa-arrow-left"></i>
                    Previous
                </button>

                <span>Page {page}</span>

                <button onClick={() => setPage(page + 1)}>
                    Next
                    <i className="fa-solid fa-arrow-right"></i>
                </button>
            </div>

        </div>
    )
}