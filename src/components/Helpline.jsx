import React from "react";
import "./Helpline.css";

const Helpline = () => {
  return (
    <div className="helpline-page">
        <div className="paw paw1">🐾</div>
  <div className="paw paw2">🐾</div>
  <div className="paw paw3">🐾</div>
  <div className="paw paw4">🐾</div>

      <div className="container">

        <div className="helpline-card">

         <h2 className="text-center helpline-title">
  🐾 Animal Rescue Helpline
        </h2>

        <p className="text-center helpline-text">
        If you find an injured, sick, or abandoned animal, please report it
        using the form below.
            </p>

            <div className="alert alert-warning text-center mt-3">
        <strong>🐾 Important Instructions</strong>
         <p className="mb-1">
         If you find an <b>abandoned dog or pet</b>, please fill the rescue request form below.
        </p>
            <p className="mb-0">
          If you find an <b>injured animal</b>, please <b>call the emergency helpline immediately</b>.
            </p>
            </div>

        <form>

            <div className="mb-3">
              <label className="form-label">Your Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Phone Number</label>
              <input
                type="tel"
                className="form-control"
                placeholder="Enter your phone number"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Animal Location</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter where the animal is located"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Upload Photo</label>
              <input
                type="file"
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Describe the Situation</label>
              <textarea
                className="form-control"
                rows="3"
                placeholder="Example: Dog injured, bleeding, unable to walk"
              ></textarea>
            </div>

            <button type="submit" className="btn rescue-btn w-100">
              🚑 Send Rescue Request
            </button>

          </form>

          <div className="text-center mt-4">
            <a
              href="tel:+919876543210"
              className="call-btn"
            >
              📞 Call Emergency Helpline
            </a>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Helpline;