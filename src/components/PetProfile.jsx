import React, { useState, useEffect } from "react";
import { useParams, useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import axios from "axios";

export default function PetProfile({ mode }) {

  const { id: paramId } = useParams();
  const location = useLocation();
  const queryId = new URLSearchParams(location.search).get("id");
  const id = paramId || queryId;

  const [pet, setPet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  const textColor = mode === "light" ? "dark" : "light";
  const mutedText = mode === "light" ? "text-muted" : "text-light opacity-75";
  const cardText = mode === "dark" ? "text-light" : "text-dark";

  const cardStyle = {
    backgroundColor: mode === "dark" ? "#1f1f23" : "#ffffff",
    borderRadius: "14px"
  };

  // ================= FETCH PET =================

  useEffect(() => {

    const fetchPet = async () => {

      if (!id) {
        setError(true);
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get(`http://localhost:5000/api/pets/${id}`);
        setPet(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError(true);
        setLoading(false);
      }

    };

    fetchPet();

  }, [id]);

  // ================= LOADING =================

  if (loading) {
    return (
      <div className={`container text-center mt-5 text-${textColor}`}>
        <h3>🐾 Loading pet profile...</h3>
      </div>
    );
  }

  // ================= ERROR =================

  if (error || !pet) {
    return (
      <div className={`container text-center mt-5 text-${textColor}`}>
        <h3>⚠️ Pet not found</h3>
      </div>
    );
  }

  const images = pet.images || pet.url || [];

  return (

    <div className={`container my-5 text-${textColor}`}>

      {/* PAGE TITLE */}

      <h2 className="text-center fw-bold mb-5">
        Meet {pet.name}
      </h2>

      <div className="row g-4 align-items-stretch">

        {/* ================= IMAGE GALLERY ================= */}

        <div className="col-lg-5">

          <div className="card shadow border-0 p-3 h-100" style={cardStyle}>

            <div
              style={{
                width: "100%",
                aspectRatio: "1 / 1",
                overflow: "hidden",
                borderRadius: "16px"
              }}
            >

              <img
                src={images.length ? `http://localhost:5000${images[activeImage]}` : ""}
                alt={pet.name}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover"
                }}
              />

            </div>

            {/* THUMBNAILS */}

            <div className="d-flex justify-content-center gap-2 mt-3 flex-wrap">

              {images.map((img, index) => (

                <div
                  key={index}
                  onClick={() => setActiveImage(index)}
                  style={{
                    width: "70px",
                    aspectRatio: "1 / 1",
                    overflow: "hidden",
                    borderRadius: "8px",
                    cursor: "pointer",
                    border:
                      activeImage === index
                        ? "3px solid #4f6cff"
                        : "2px solid rgba(255,255,255,0.15)"
                  }}
                >

                  <img
                    src={`http://localhost:5000${img}`}
                    alt="thumbnail"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover"
                    }}
                  />

                </div>

              ))}

            </div>

          </div>

        </div>

        {/* ================= INFO SECTION ================= */}

        <div className="col-lg-7 d-flex flex-column gap-4">

          {/* BASIC INFO */}

          <div className="card shadow border-0 flex-grow-1" style={cardStyle}>

            <div className={`card-body ${cardText}`}>

              <div className="d-flex justify-content-between align-items-center mb-3">

                <h3 className="fw-bold mb-0">{pet.name}</h3>

                <span
                  className={`badge ${
                    pet.status === "available"
                      ? "bg-success"
                      : "bg-secondary"
                  }`}
                >
                  {pet.status}
                </span>

              </div>

              <div className="row">

                <div className="col-md-6 mb-2">
                  <strong>Type:</strong> {pet.type}
                </div>

                <div className="col-md-6 mb-2">
                  <strong>Breed:</strong> {pet.breed}
                </div>

                <div className="col-md-6 mb-2">
                  <strong>Age:</strong> {pet.age}
                </div>

                <div className="col-md-6 mb-2">
                  <strong>Gender:</strong> {pet.gender}
                </div>

              </div>

            </div>

          </div>

          {/* HEALTH */}

          <div className="card shadow border-0 flex-grow-1" style={cardStyle}>

            <div className={`card-body ${cardText}`}>

              <h5 className="fw-bold mb-3">Health Information</h5>

              <div className="row">

                <div className="col-md-6 mb-2">
                  <strong>Vaccinated:</strong>{" "}
                  {pet.health?.vaccinated ? "Yes" : "No"}
                </div>

                <div className="col-md-6 mb-2">
                  <strong>Condition:</strong> {pet.health?.condition}
                </div>

              </div>

            </div>

          </div>

          {/* BEHAVIOR */}

          <div className="card shadow border-0 flex-grow-1" style={cardStyle}>

            <div className={`card-body ${cardText}`}>

              <h5 className="fw-bold mb-3">Behavior & Temperament</h5>

              <p className={mutedText}>
                {pet.behavior?.temperament}
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* ================= DESCRIPTION BLOCK ================= */}

      <div className="card shadow border-0 mt-5" style={cardStyle}>

        <div className={`card-body ${cardText}`}>

          <h4 className="fw-bold mb-3">
            About {pet.name}
          </h4>

          <p className={mutedText}>
            {pet.description}
          </p>

          <Link
            to="/RegisterPage"
            className={`btn btn-${mode === "light" ? "dark" : "light"}`}
          >
            Adopt {pet.name}
          </Link>

        </div>

      </div>

    </div>

  );
}