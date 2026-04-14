import React from "react";
import { Link } from "react-router-dom";

import img1 from "../components/assets/banner1.jpeg";
import img2 from "../components/assets/banner2.jpeg";
import img3 from "../components/assets/banner3.jpeg";

export default function Home(props) {
  const images = [img1, img2, img3];
  return (
    <>
      <div className="container py-5">
        <div className="mx-1 row align-items-center bg-primary text-light rounded-4 p-5 shadow-lg">
          {/* LEFT TEXT */}
          <div className="col-md-6">
            <h1 className="display-4 fw-bold mb-3">
              Save a Life<span>.</span>
            </h1>

            <p className="fs-5 lh-lg mb-4 opacity-90">
              Bringing warmth, compassion, and lifelong companionship into every
              home through responsible pet adoption.
            </p>

            <Link to="/pets" className="btn btn-warning btn-lg fw-semibold">
              Adopt Now
            </Link>
          </div>

          {/* RIGHT CAROUSEL */}
          <div className="col-md-6 mt-4 mt-md-0">
            <div
              id="homeCarousel"
              className="carousel slide"
              data-bs-ride="carousel"
              data-bs-interval="2500"
            >
              <div className="carousel-inner rounded-4 shadow">
                {images.map((img, index) => (
                  <div
                    key={index}
                    className={`carousel-item ${index === 0 ? "active" : ""}`}
                  >
                    <img
                      src={img}
                      className="d-block w-100"
                      alt={`Slide ${index}`}
                    />
                  </div>
                ))}
              </div>

              {/* Controls */}
              <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#homeCarousel"
                data-bs-slide="prev"
              >
                <span className="carousel-control-prev-icon"></span>
              </button>

              <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#homeCarousel"
                data-bs-slide="next"
              >
                <span className="carousel-control-next-icon"></span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container my-5">
        <div
          className="card shadow-lg border-0 text-light p-5"
          style={{ backgroundColor: "#D92323" }}
        >
          <h2 className="display-6 fw-bold text-center mb-4">
            Why Adopt a Pet
          </h2>

          <p className="fs-5 lh-lg fw-medium text-center text-light opacity-95">
            Adopting a pet is a meaningful and life-changing decision rooted in
            kindness, responsibility, and compassion. Millions of animals are
            abandoned each year due to circumstances beyond their control.
            <br />
            <br />
            When you adopt, you give these animals a second chance at life while
            helping shelters rescue even more pets in need.
            <br />
            <br />
            Pets offer unconditional love, emotional support, and companionship.
            They reduce stress, encourage healthier lifestyles, and bring joy
            into everyday life.
            <br />
            <br />
            Adoption supports animal welfare, discourages unethical breeding,
            and helps build a society where every life is valued.
          </p>
        </div>
      </div>

      <div className="container py-5" id="adoption-process">
        <h2
          className={`display-6 fw-bold text-center mb-5 text-${props.mode === "light" ? "dark" : "light"}`}
        >
          Adoption Process
        </h2>

        <div className="row g-4">
          {[
            {
              step: "Step 1",
              title: "Explore Pets",
              text: "Browse available pets and choose the one that fits your lifestyle.",
            },
            {
              step: "Step 2",
              title: "Submit Request",
              text: "Fill out a simple adoption form with your basic details.",
            },
            {
              step: "Step 3",
              title: "Review & Verification",
              text: "Our team ensures the pet will have a safe and loving home.",
            },
            {
              step: "Step 4",
              title: "Meet & Greet",
              text: "Meet the pet at the shelter or through a virtual interaction.",
            },
            {
              step: "Step 5",
              title: "Adoption Approval",
              text: "Receive confirmation and complete adoption formalities.",
            },
            {
              step: "Step 6",
              title: "Take Pet Home",
              text: "Welcome your new companion and begin your journey together.",
            },
          ].map((item, index) => (
            <div className="col-md-4" key={index}>
              <div className="card h-100 shadow-sm border-0">
                <div
                  className="card-header text-center fw-semibold text-dark"
                  style={{ backgroundColor: "#FFCF00" }}
                >
                  {item.step}
                </div>

                <div className="card-body bg-warning-subtle text-center">
                  <h5 className="card-title fw-bold mb-2">{item.title}</h5>
                  <p className="card-text fs-6 text-dark">{item.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
