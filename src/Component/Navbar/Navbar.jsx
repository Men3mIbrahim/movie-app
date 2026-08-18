import React from 'react'
import { NavLink } from 'react-router-dom'
import './Navbar.css'

export default function Navbar({ userData, logOut }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark custom-navbar">
      <div className="container-fluid">

        <NavLink to="/" className="navbar-brand">
          LandShows
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarContent"
        >

          <ul className="navbar-nav mx-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  isActive ? 'nav-link active-link' : 'nav-link'
                }
              >
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/movies"
                className={({ isActive }) =>
                  isActive ? 'nav-link active-link' : 'nav-link'
                }
              >
                Movies
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/tvShows"
                className={({ isActive }) =>
                  isActive ? 'nav-link active-link' : 'nav-link'
                }
              >
                TV Shows
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/search"
                className={({ isActive }) =>
                  isActive ? 'nav-link active-link' : 'nav-link'
                }
              >
                <i className="fa-solid fa-magnifying-glass me-1"></i>
                Search
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/favMovies"
                className={({ isActive }) =>
                  isActive ? 'nav-link active-link' : 'nav-link'
                }
              >
                <i className="fa-solid fa-heart me-1"></i>
                Favorites
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive ? 'nav-link active-link' : 'nav-link'
                }
              >
                About
              </NavLink>
            </li>

          </ul>

          <div className="navbar-social">
            <i className="fab fa-facebook"></i>
            <i className="fab fa-instagram"></i>
            <i className="fab fa-github"></i>
          </div>

        </div>
      </div>
    </nav>
  )
}