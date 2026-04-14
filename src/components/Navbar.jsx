import { Link } from "react-router-dom";
import React, { useState, useEffect } from "react";
import AuthModel from "./AuthModel";

export default function Navbar(props) {
  const [showAuth, setShowAuth] = useState(false);
  const [user, setUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  // 🔁 Check login state
  const checkUser = () => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setUser(null);
    }
  };

  useEffect(() => {
    checkUser();
  }, []);

  // 🔁 Detect login changes
  useEffect(() => {
    window.addEventListener("storage", checkUser);
    return () => window.removeEventListener("storage", checkUser);
  }, []);

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  // 🔎 Search
  const handleSearch = (e) => {
    e.preventDefault();

    const trimmed = searchTerm.trim();
    if (!trimmed) return;

    const encoded = encodeURIComponent(trimmed);
    window.location.href = `/Pets?search=${encoded}`;
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-info shadow-lg sticky-top">
        <div className="container-fluid">

          {/* Brand */}
          <Link
            className="navbar-brand d-flex align-items-center gap-3 fw-bold"
            to="/"
          >
            <div
              className="d-flex align-items-center justify-content-center rounded-circle shadow"
              style={{
                width: "40px",
                height: "40px",
                background: "linear-gradient(135deg,#ff4d4d,#ff1a1a)",
                color: "white",
                fontSize: "18px"
              }}
            >
              <i className="bi bi-heart-fill"></i>
            </div>

            <div className="d-flex flex-column lh-1">
              <span className="text-white fs-5">{props.title}</span>
              <small className="text-danger fw-semibold">Pet Adoption</small>
            </div>
          </Link>

          {/* Mobile Toggle */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">

            {/* LEFT SIDE */}
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">

              <li className="nav-item">
                <Link className="nav-link text-danger fw-semibold" to="/">
                  Home
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link text-danger fw-semibold" to="/Helpline">
                  HelpLine!
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link text-danger fw-semibold" to="/Pets">
                  Pets
                </Link>
              </li>

              {/* Types of Pets */}
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle text-danger fw-semibold"
                  href="/"
                  role="button"
                  data-bs-toggle="dropdown"
                >
                  Types 'o Pets
                </a>

                <ul className={`dropdown-menu bg-${props.mode}`}>
                  <li>
                    <Link
                      className={`dropdown-item text-${props.mode === "dark" ? "light" : "dark"}`}
                      to="/Cats"
                    >
                      Cats
                    </Link>
                  </li>

                  <li>
                    <Link
                      className={`dropdown-item text-${props.mode === "dark" ? "light" : "dark"}`}
                      to="/Dogs"
                    >
                      Dogs
                    </Link>
                  </li>
                </ul>
              </li>

              {/* Follow Us */}
              <li className="nav-item dropdown">
                <button
                  className="btn btn-danger dropdown-toggle rounded-pill px-3 ms-2"
                  data-bs-toggle="dropdown"
                >
                  Follow Us
                </button>

                <ul className="dropdown-menu dropdown-menu-end shadow-lg border-0 rounded-4 p-3 text-center">

                  <li className="mb-2">
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline-danger w-100 rounded-pill d-flex align-items-center justify-content-center gap-2"
                    >
                      <i className="bi bi-instagram"></i> Instagram
                    </a>
                  </li>

                  <li className="mb-2">
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline-primary w-100 rounded-pill d-flex align-items-center justify-content-center gap-2"
                    >
                      <i className="bi bi-facebook"></i> Facebook
                    </a>
                  </li>

                  <li>
                    <a
                      href="https://youtube.com"
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-dark w-100 rounded-pill d-flex align-items-center justify-content-center gap-2"
                    >
                      <i className="bi bi-youtube"></i> YouTube
                    </a>
                  </li>

                </ul>
              </li>

              <li className="nav-item dropdown">
                <Link to="/Support">
                  <button className="btn btn-danger rounded-pill px-3 ms-2">
                    Support Us
                  </button>
                </Link> 
              </li>

            </ul>

            {/* RIGHT SIDE */}
            <div className="d-flex align-items-center gap-3">

              {/* 🌙 Dark Mode */}
              <div className="form-check form-switch text-light d-flex align-items-center mb-0">
                <input
                  className="form-check-input"
                  onClick={props.toggleMode}
                  type="checkbox"
                  role="switch"
                  id="switchCheckDefault"
                />

                <label
                  className="form-check-label ms-2 mb-0 text-danger fw-semibold"
                  htmlFor="switchCheckDefault"
                >
                  {props.mode === "light" ? "Dark" : "Light"}
                </label>
              </div>

              {/* 🔎 Search */}
              <form className="d-flex" onSubmit={handleSearch}>
                <input
                  className="form-control"
                  type="search"
                  placeholder="Search pets..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={{ width: "180px" }}
                />

                <button className="btn btn-outline-dark ms-2 text-danger fw-semibold" type="submit">
                  Search
                </button>
              </form>

              {/* AUTH */}
              <div className="d-flex align-items-center gap-2">

                {user ? (
                  <>
                    <span className="text-light fw-semibold">
                      Welcome {user.user}
                    </span>

                    <button
                      onClick={handleLogout}
                      className="btn btn-sm btn-danger"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => setShowAuth(true)}
                    className="d-flex align-items-center justify-content-center rounded-circle shadow-sm"
                    style={{
                      width: "38px",
                      height: "38px",
                      backgroundColor: "#ff1a1a",
                      color: "white",
                      border: "none"
                    }}
                  >
                    <i className="bi bi-person-fill"></i>
                  </button>
                )}

              </div>

            </div>
          </div>
        </div>
      </nav>

      {/* Auth Modal */}
      {!user && (
        <AuthModel
          show={showAuth}
          handleClose={() => setShowAuth(false)}
          mode={props.mode}
        />
      )}
    </>
  );
}