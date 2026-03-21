import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar({ userData, logOut }) {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-dark navbar-dark">
        <div className="container-fluid">
          <h5 className="navbar-brand mt-1">LandShows</h5>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            {userData ? (
              <ul className="navbar-nav w-100 d-flex justify-content-between align-items-center">
                {/* 👈 اليسار */}
                <div className="d-flex gap-3">
                  <li className="nav-item">
                    <Link className="nav-link" to="/">
                      Home
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="about">
                      About
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="movies">
                      Movies
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="profile">
                      Profile
                    </Link>
                  </li>
                </div>

                {/* 👉 اليمين */}
                <div className="d-flex align-items-center gap-3">
                  <Link className="nav-link text-info" to="profile">
                    Welcome {userData.first_name}
                  </Link>
                  <span
                    onClick={logOut}
                    className="nav-link text-danger"
                    style={{ cursor: "pointer" }}
                  >
                    Logout
                  </span>
                    <i className="fab fa-facebook"></i>
                    <i className="fab fa-instagram"></i>
                    <i className="fab fa-twitter"></i>
                    <i className="fab fa-spotify"></i>
                    <i className="fab fa-youtube"></i>
                </div>
              </ul>
            ) : (
              <ul className="navbar-nav ms-auto d-flex align-items-center gap-3">
                <i className="fab fa-facebook"></i>
                <i className="fab fa-instagram"></i>
                <i className="fab fa-twitter"></i>
                <i className="fab fa-spotify"></i>
                <i className="fab fa-youtube"></i>
                <Link className="nav-link" to="register">
                  Register
                </Link>
                <Link className="nav-link" to="login">
                  Login
                </Link>
              </ul>
            )}
          </div>
        </div>
      </nav>
    </>
  );
}
