import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import MediaItem from '../MediaItem/MediaItem'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import './TvShows.css'

export default function TvShows({ addToFav, removeFromFav, favorites }) {
    const [popular, setPopular] = useState([])
    const [topRated, setTopRated] = useState([])
    const [onAir, setOnAir] = useState([])
    const [loading, setLoading] = useState(true)
    const [page, setPage] = useState(1)

    const API_KEY = 'a00f2153c5c37a7d0fca3a6b9a37185f'

    async function getTvShows() {
        try {
            setLoading(true)

            const [popularRes, topRatedRes, onAirRes] = await Promise.all([
                axios.get(
                    `https://api.themoviedb.org/3/tv/popular?api_key=${API_KEY}&page=${page}`
                ),
                axios.get(
                    `https://api.themoviedb.org/3/tv/top_rated?api_key=${API_KEY}&page=${page}`
                ),
                axios.get(
                    `https://api.themoviedb.org/3/tv/on_the_air?api_key=${API_KEY}&page=${page}`
                )
            ])

            setPopular(popularRes.data.results)
            setTopRated(topRatedRes.data.results)
            setOnAir(onAirRes.data.results)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getTvShows()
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
                className="tv-swiper"
            >
                {data.slice(0, 10).map((show) => (
                    <SwiperSlide key={show.id}>
                        <MediaItem
                            movie={{ ...show, media_type: 'tv' }}
                            addToFav={addToFav}
                            removeFromFav={removeFromFav}
                            isFav={favorites.some((m) => m.id === show.id)}
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
        )
    }

    if (loading) {
        return (
            <div className="tv-loading">
                <i className="fas fa-spinner fa-spin"></i>
            </div>
        )
    }

    return (
        <div className="tv-page">

            <motion.div
                className="tv-header"
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className="section-line"></div>
                <h1>TV Shows</h1>
                <p>Discover the most popular and highly rated TV shows</p>
            </motion.div>

            <section className="tv-section">
                <div className="section-title">
                    <h2>Popular <span>TV Shows</span></h2>
                    <p>What everyone is watching</p>
                </div>

                {renderSlider(popular)}
            </section>

            <section className="tv-section">
                <div className="section-title">
                    <h2>Top Rated <span>TV Shows</span></h2>
                    <p>The highest rated TV shows</p>
                </div>

                {renderSlider(topRated)}
            </section>

            <section className="tv-section">
                <div className="section-title">
                    <h2>On The <span>Air</span></h2>
                    <p>TV shows currently airing</p>
                </div>

                {renderSlider(onAir)}
            </section>

            <div className="tv-pagination">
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