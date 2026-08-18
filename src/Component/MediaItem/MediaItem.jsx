import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import avatar from '../../avatar.jpg'
import { Link } from 'react-router-dom'

import './MediaItem.css'

export default function MediaItem({
    movie,
    addToFav,
    removeFromFav,
    isFav
}) {
    const [showMsg, setShowMsg] = useState(false)

    const image = movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : movie.profile_path
            ? `https://image.tmdb.org/t/p/w500${movie.profile_path}`
            : avatar

    const title = movie.title || movie.name

    function handleAddFav(e) {
        e.preventDefault()
        e.stopPropagation()

        addToFav(movie)
        setShowMsg(true)

        setTimeout(() => {
            setShowMsg(false)
        }, 1500)
    }

    function handleRemoveFav(e) {
        e.preventDefault()
        e.stopPropagation()

        removeFromFav(movie.id)
    }

    return (
        <motion.div
            className="media-slide"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
        >
            <Link
                className="movie-link"
                to={`/movieDetails/${movie.media_type}/${movie.id}`}
            >
                <motion.div
                    className="movie position-relative"
                    whileHover={{
                        y: -10,
                        scale: 1.03
                    }}
                    transition={{
                        type: 'spring',
                        stiffness: 300,
                        damping: 20
                    }}
                >

                    <div className="movie-image-wrapper">
                        <img
                            className="movie-image"
                            src={image}
                            alt={title}
                        />

                        <div className="movie-overlay">
                            <motion.div
                                className="play-button"
                                whileHover={{ scale: 1.15 }}
                            >
                                <i className="fa-solid fa-play"></i>
                            </motion.div>
                        </div>
                    </div>

                    <h3 className="movie-title">
                        {title}
                    </h3>

                    <div className="movie-actions">

                        <motion.button
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.85 }}
                            onClick={handleAddFav}
                            className={`favorite-btn ${isFav ? 'active' : ''}`}
                        >
                            <i className="fa-solid fa-heart"></i>
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.85 }}
                            onClick={handleRemoveFav}
                            className="remove-favorite-btn"
                        >
                            <i className="fa-solid fa-heart-circle-minus"></i>
                        </motion.button>

                    </div>

                    {movie.vote_average > 0 && (
                        <div className="vote">
                            <i className="fa-solid fa-star"></i>
                            {movie.vote_average.toFixed(1)}
                        </div>
                    )}

                </motion.div>
            </Link>

            <AnimatePresence>
                {showMsg && (
                    <motion.div
                        className="fav-msg"
                        initial={{
                            opacity: 0,
                            y: 20,
                            scale: 0.8
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                            scale: 1
                        }}
                        exit={{
                            opacity: 0,
                            y: -20,
                            scale: 0.8
                        }}
                        transition={{
                            duration: 0.3
                        }}
                    >
                        Added ❤️
                    </motion.div>
                )}
            </AnimatePresence>

        </motion.div>
    )
}