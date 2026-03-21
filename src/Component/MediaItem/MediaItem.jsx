import React from 'react'
import avatar from '../../avatar.jpg'
import { Link } from 'react-router-dom'


export default function MediaItem({movie}) {
    return <>
        <div className='col-md-2 '>
            <Link to={`/movieDetails/${movie.media_type}/${movie.id}`}>
                <div className="movie position-relative ">
                {movie.poster_path?<img className='w-100' src={'https://image.tmdb.org/t/p/w500'+ movie.poster_path} />:''}
                {movie.profile_path?<img className='w-100' src={'https://image.tmdb.org/t/p/w500'+ movie.profile_path} />:''}
                {!movie.poster_path && !movie.profile_path ? <img className='w-100' src={avatar}/>:''}
                <h3 className='fw-bold my-3 h6'>{movie.title}{movie.name}</h3>
                {movie.vote_average?<div className="vote p-2 text-center position-absolute top-0 end-0">{movie.vote_average?.toFixed(1)}</div>:''}
            </div>
            </Link>
            
        </div>
    </>
}
