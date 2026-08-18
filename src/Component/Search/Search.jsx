import React, { useState } from 'react'
import axios from 'axios'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import MediaItem from '../MediaItem/MediaItem'
import avatar from '../../avatar.jpg'
import './Search.css'

export default function Search({ addToFav, removeFromFav, favorites }) {
    const [query, setQuery] = useState('')
    const [movies, setMovies] = useState([])
    const [people, setPeople] = useState([])
    const [loading, setLoading] = useState(false)
    const [searched, setSearched] = useState(false)

    const API_KEY = 'a00f2153c5c37a7d0fca3a6b9a37185f'

    async function searchMovies(e) {
        e.preventDefault()

        if (!query.trim()) return

        try {
            setLoading(true)
            setSearched(true)

            const { data } = await axios.get(
                `https://api.themoviedb.org/3/search/multi?api_key=${API_KEY}&query=${query}`
            )

            const results = data.results || []

            setMovies(
                results.filter(
                    (item) =>
                        item.media_type === 'movie' ||
                        item.media_type === 'tv'
                )
            )

            setPeople(
                results.filter(
                    (item) => item.media_type === 'person'
                )
            )
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="search-page">

            <motion.div
                className="search-header"
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <div className="section-line"></div>
                <h1>Search</h1>
                <p>Find your favorite movies, TV shows and stars</p>
            </motion.div>

            <motion.form
                className="search-form"
                onSubmit={searchMovies}
                initial={{ opacity: 0, scale: .95 }}
                animate={{ opacity: 1, scale: 1 }}
            >
                <i className="fa-solid fa-magnifying-glass"></i>

                <input
                    type="text"
                    placeholder="Search movies, TV shows or people..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />

                <button type="submit">
                    Search
                </button>
            </motion.form>

            {loading && (
                <div className="search-loading">
                    <i className="fas fa-spinner fa-spin"></i>
                </div>
            )}

            {!loading && searched && movies.length === 0 && people.length === 0 && (
                <motion.div
                    className="no-results"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                >
                    <i className="fa-solid fa-face-sad-tear"></i>
                    <h3>No results found</h3>
                    <p>Try searching with another name.</p>
                </motion.div>
            )}

            {!loading && movies.length > 0 && (
                <section className="search-section">

                    <div className="search-section-title">
                        <h2>
                            Movies & <span>TV Shows</span>
                        </h2>
                        <p>Search results</p>
                    </div>

                    <div className="search-grid">

                        {movies.map((movie, index) => (
                            <motion.div
                                key={`${movie.media_type}-${movie.id}`}
                                initial={{
                                    opacity: 0,
                                    y: 30
                                }}
                                animate={{
                                    opacity: 1,
                                    y: 0
                                }}
                                transition={{
                                    delay: index * .05
                                }}
                            >
                                <MediaItem
                                    movie={movie}
                                    addToFav={addToFav}
                                    removeFromFav={removeFromFav}
                                    isFav={favorites.some(
                                        (m) => m.id === movie.id
                                    )}
                                />
                            </motion.div>
                        ))}

                    </div>

                </section>
            )}


        </div>
    )
}