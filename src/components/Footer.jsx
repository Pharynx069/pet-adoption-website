// import React from 'react'
// import PropTypes from 'prop-types'

export default function Footer(props) {
  return (
    <div>
      <footer className={`bg-${props.mode} text-${props.mode === 'light' ? 'dark' : 'light'} pt-5 pb-3`}>
      <div className="container">
        <div className="row">

          <div className="col-md-4 mb-3">
            <h5 className="fw-bold">{props.title}</h5>
            <p className="text-secondary">
              Please adopt a cute cat or a cute dog from us If you are feeling lonely, I assure you, they will definitely take your loneliness away from you. - Eshaan & Shivankit
            </p>
          </div>

          <div className="col-md-4 mb-3">
            <h6 className="fw-bold">Quick Links</h6>
            <ul className="list-unstyled">
              <li><a href="/" className="text-secondary text-decoration-none">Home</a></li>
              <li><a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="text-secondary text-decoration-none">Instagram</a></li>
              <li><a href="https://www.facebook.com" target="_blank" rel="noreferrer" className="text-secondary text-decoration-none">FaceBook</a></li>
              <li><a href="https://www.youtube.com" target="_blank" rel="noreferrer" className="text-secondary text-decoration-none">YouTube</a></li>
            </ul>
          </div>

          <div className="col-md-4 mb-3">
            <h6 className="fw-bold">Contact</h6>
            <p className="text-secondary mb-1">📧 support@E&SPetAdoption.com</p>
            <p className="text-secondary mb-1">📞 +91 98765 43210</p>
            <p className="text-secondary">DAV College, Asr, Punjab, India</p>
          </div>

        </div>

        <hr className="border-secondary" />

        <div className="text-center text-secondary">
          © 2026 E&S Pet Adoption. All rights reserved.
        </div>
      </div>
    </footer>
    </div>
  )
}
 