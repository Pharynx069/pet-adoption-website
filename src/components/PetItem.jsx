import React, { Component } from "react";
import { Link } from "react-router-dom";

class PetItem extends Component {
  constructor(props) {
    super(props);

    this.state = {
      currentImage: 0,
    };
  }

  handlePrev = () => {
    const { url } = this.props;

    this.setState((prev) => ({
      currentImage:
        prev.currentImage === 0 ? url.length - 1 : prev.currentImage - 1,
    }));
  };

  handleNext = () => {
    const { url } = this.props;

    this.setState((prev) => ({
      currentImage:
        prev.currentImage === url.length - 1 ? 0 : prev.currentImage + 1,
    }));
  };

  render() {
    const { title, url, type, age, gender, status, mode, petID } = this.props;

    const { currentImage } = this.state;

    return (
      <div className="my-4">
        <div
          className={`card h-100 border rounded border-${
            mode === "light" ? "dark" : "light"
          } bg-${mode} text-${mode === "light" ? "dark" : "light"}`}
          style={{ width: "18rem" }}
        >
          {/* IMAGE SLIDER */}
          <div style={{ position: "relative" }}>
            <img
              src={`http://localhost:5000${url[currentImage]}`}
              className="card-img-top"
              alt={title}
              style={{ objectFit: "cover" }}
            />

            {url.length > 1 && (
              <>
                <button
                  onClick={this.handlePrev}
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "5px",
                    transform: "translateY(-50%)",
                    background: "rgba(0,0,0,0.5)",
                    color: "white",
                    border: "none",
                    borderRadius: "50%",
                    width: "30px",
                    height: "30px",
                    cursor: "pointer",
                  }}
                >
                  ‹
                </button>

                <button
                  onClick={this.handleNext}
                  style={{
                    position: "absolute",
                    top: "50%",
                    right: "5px",
                    transform: "translateY(-50%)",
                    background: "rgba(0,0,0,0.5)",
                    color: "white",
                    border: "none",
                    borderRadius: "50%",
                    width: "30px",
                    height: "30px",
                    cursor: "pointer",
                  }}
                >
                  ›
                </button>
              </>
            )}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "6px",
              marginTop: "8px",
            }}
          >
            {url.map((_, index) => (
              <span
                key={index}
                onClick={() => this.setState({ currentImage: index })}
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  backgroundColor:
                    this.state.currentImage === index ? "#000" : "#ccc",
                  cursor: "pointer",
                  display: "inline-block",
                }}
              />
            ))}
          </div>

          <div className="card-body">
            <h5 className="card-title">{title}</h5>
            <h6 className="card-subtitle mb-2">{type}</h6>
            <h6 className="card-subtitle mb-2">{age}</h6>
            <h6 className="card-subtitle mb-2">{gender}</h6>
            <h6 className="card-subtitle mb-2">{status}</h6>

            <Link
              to={`/PetProfile/${petID}`}
              className={`btn btn-${mode === "light" ? "dark" : "light"}`}
            >
              🥺 Adopt Me 🥺
            </Link>
          </div>
        </div>
      </div>
    );
  }
}

export default PetItem;
