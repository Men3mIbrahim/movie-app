import "./App.css";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { useState } from "react";

import Layout from "./Component/Layout/Layout";
import Home from "./Component/Home/Home";
import About from "./Component/About/About";
import Movies from "./Component/Movies/Movies";
import NotFound from "./Component/NotFound/NotFound";
import MovieDetails from "./Component/MovieDetails/MovieDetails";
import FavMovies from "./Component/FavMovies/FavMovies";
import TvShows from "./Component/TvShows/TvShows";
import Search from './Component/Search/Search'

export default function App() {
  const [favorites, setFavorites] = useState([]);

  function addToFav(movie) {
    if (!movie || !movie.id) return;

    setFavorites((prev) => {
      if (prev.find((m) => m && m.id === movie.id)) {
        return prev;
      }

      return [...prev, movie];
    });
  }

  function removeFromFav(id) {
    if (!id) return;

    setFavorites((prev) => prev.filter((m) => m && m.id !== id));
  }

  const routers = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      errorElement: <NotFound />,

      children: [
        {
          index: true,
          element: (
            <Home
              addToFav={addToFav}
              removeFromFav={removeFromFav}
              favorites={favorites}
            />
          ),
        },
        {
          path: "tvShows",
          element: (
            <TvShows
              addToFav={addToFav}
              removeFromFav={removeFromFav}
              favorites={favorites}
            />
          ),
        },
        
        {
  path: 'search',
  element: (
    <Search
      addToFav={addToFav}
      removeFromFav={removeFromFav}
      favorites={favorites}
    />
  ),
},

        {
          path: "about",
          element: <About />,
        },

        {
          path: "movies",
          element: (
            <Movies
              addToFav={addToFav}
              removeFromFav={removeFromFav}
              favorites={favorites}
            />
          ),
        },

        {
          path: "favMovies",
          element: (
            <FavMovies
              addToFav={addToFav}
              removeFromFav={removeFromFav}
              favorites={favorites}
            />
          ),
        },

        {
          path: "movieDetails/:media_type/:id",
          element: <MovieDetails />,
        },
      ],
    },
  ]);

  return <RouterProvider router={routers} />;
}
