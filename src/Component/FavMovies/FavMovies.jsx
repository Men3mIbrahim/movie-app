import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './FavMovies.css'

export default function Favorites({ favorites, removeFromFav }) {
    return (
        <div className="favorites-page">

            <motion.div
                className="favorites-header"
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <div className="section-line"></div>
                <h2>❤️ My Favorites</h2>
                <p>Your favorite movies and TV shows</p>
            </motion.div>

            {favorites.length === 0 ? (
                <motion.div
                    className="empty-favorites"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                >
                    <i className="fa-regular fa-heart"></i>
                    <h3>No favorites yet</h3>
                    <p>Start adding movies and shows you love ❤️</p>
                </motion.div>
            ) : (
                <div className="favorites-grid">

                    {favorites.map((movie, index) => {

                        const image = movie.poster_path
                            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                            : 'https://via.placeholder.com/500x750?text=No+Image'

                        const title = movie.title || movie.name

                        return (
                            <motion.div
                                className="favorite-card"
                                key={movie.id}
                                initial={{
                                    opacity: 0,
                                    y: 40
                                }}
                                animate={{
                                    opacity: 1,
                                    y: 0
                                }}
                                transition={{
                                    duration: 0.4,
                                    delay: index * 0.05
                                }}
                                whileHover={{
                                    y: -10
                                }}
                            >

                                <div className="favorite-image-wrapper">

                                    <Link
                                        to={`/movieDetails/${movie.media_type}/${movie.id}`}
                                    >
                                        <img
                                            src={image}
                                            alt={title}
                                        />

                                        <div className="favorite-overlay">
                                            <motion.div
                                                className="favorite-play"
                                                whileHover={{ scale: 1.15 }}
                                            >
                                                <i className="fa-solid fa-play"></i>
                                            </motion.div>
                                        </div>
                                    </Link>

                                    {movie.vote_average > 0 && (
                                        <div className="favorite-rating">
                                            <i className="fa-solid fa-star"></i>
                                            {movie.vote_average.toFixed(1)}
                                        </div>
                                    )}

                                </div>

                                <h3>{title}</h3>

                                <motion.button
                                    className="remove-btn"
                                    onClick={() => removeFromFav(movie.id)}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.9 }}
                                >
                                    <i className="fa-solid fa-trash"></i>
                                    Remove
                                </motion.button>

                            </motion.div>
                        )
                    })}

                </div>
            )}
        </div>
    )
}