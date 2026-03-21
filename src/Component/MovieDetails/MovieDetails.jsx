import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function MovieDetails() {
  const [itemDetails, setItemDetails] = useState({});
  const [similar, setSimilar] = useState([]);

  const { id, media_type } = useParams();

  async function getItemDetails() {
    const { data } = await axios.get(
      `https://api.themoviedb.org/3/${media_type}/${id}?api_key=a00f2153c5c37a7d0fca3a6b9a37185f`
    );
    setItemDetails(data);
  }

  async function getSimilar() {
    const { data } = await axios.get(
      `https://api.themoviedb.org/3/${media_type}/${id}/similar?api_key=a00f2153c5c37a7d0fca3a6b9a37185f`
    );
    setSimilar(data.results);
  }

  useEffect(() => {
    getItemDetails();
    getSimilar();
  }, [id, media_type]);

  return (
    <>
      <div className="row">
        <div className="col-md-4">
          <img
            src={'https://image.tmdb.org/t/p/w500' + itemDetails.poster_path}
            className="w-100"
            alt={itemDetails.title || itemDetails.name}
          />
        </div>
        <div className="col-md-8">
          <h2>{itemDetails.title || itemDetails.name}</h2>
          <p>{itemDetails.overview}</p>
          <ul>
            <li><strong>Vote:</strong> {itemDetails.vote_average}</li>
            <li><strong>Release Date:</strong> {itemDetails.release_date || itemDetails.first_air_date}</li>
          </ul>
        </div>
      </div>

      <div className="row mt-4">
        {similar.slice(0, 10).map((movie) => (
          <div className="col-md-2" key={movie.id}>
            <div className="movie position-relative">
              <img
                className="w-100"
                src={
                  movie.poster_path
                    ? 'https://image.tmdb.org/t/p/w500' + movie.poster_path
                    : movie.profile_path
                      ? 'https://image.tmdb.org/t/p/w500' + movie.profile_path
                      : 'https://via.placeholder.com/500x750?text=No+Image'
                }
                alt={movie.title || movie.name}
              />
              <h3 className="fw-bold my-3 h6">{movie.title || movie.name}</h3>
              {movie.vote_average && (
                <div className="vote p-2 text-center position-absolute top-0 end-0">
                  {movie.vote_average.toFixed(1)}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
