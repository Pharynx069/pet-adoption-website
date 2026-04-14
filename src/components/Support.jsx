import "./Support.css";
export default function Support() {
  return (
    <div className="support-page">

      {/* PAW ANIMATION */}
      <div className="paw-container">
        <span>🐾</span>
        <span>🐾</span>
        <span>🐾</span>
        <span>🐾</span>
        <span>🐾</span>
      </div>


      {/* HERO SECTION */}
<div className="container py-5 text-center">

  <h1 className="text-danger fw-bold mb-3">
    Support Our Mission
  </h1>

  <p className="lead mx-auto fw-bold" style={{maxWidth:"850px"}}>
    At E&S Pet Adoption, our mission is to give every abandoned and
    injured animal a second chance at life. We believe every pet deserves
    love, safety, and a caring home. Unlike many platforms, we do NOT
    sell pets. Instead, we rescue animals that have been abandoned,
    neglected, or found injured on the streets.

    Every rescued animal receives proper medical attention, food,
    shelter, and care from our volunteers and veterinary partners.
    Many of these animals arrive scared or injured, and our team works
    hard to nurse them back to health and help them trust humans again.

    Once they recover, we help them find loving forever homes.
    Our goal is responsible adoption where pets and families are matched
    carefully to ensure a happy life for both.

    Your support helps us provide food, treatment, vaccinations,
    emergency care, and shelter for rescued animals. With your help,
    we can save more lives and give them the future they deserve.
  </p>

</div>


      {/* IMPACT SECTION */}
      <div className="container py-5">
        <div className="row text-center g-4">

          <div className="col-md-4">
            <div className="card shadow border-0 p-4">
              <h2 className="text-danger">150+</h2>
              <p className="mb-0">Animals Rescued</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow border-0 p-4">
              <h2 className="text-danger">300+</h2>
              <p className="mb-0">Medical Treatments</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow border-0 p-4">
              <h2 className="text-danger">120+</h2>
              <p className="mb-0">Successful Adoptions</p>
            </div>
          </div>

        </div>
      </div>


     {/* DONATION SECTION */}
<div className="bg-light py-5">
  <div className="container text-center">

    <h2 className="mb-3">
      Help Us Save More Lives
    </h2>

    <p className="mb-4">
      Your donation helps us provide food, shelter, vaccinations,
      and medical treatment for rescued animals.
    </p>

    {/* Donate Button */}
    <a
      href="upi://pay?pa=shivankit.sharma05@oksbi&pn=ESPetAdoption&cu=INR"
      className="btn btn-danger btn-lg px-4"
    >
      ❤️ Donate
    </a>

    {/* QR Code for Desktop Users */}
    <div className="mt-4">
      <p>Scan with Google Pay / PhonePe</p>

      <img
        src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=eshaan@naviaxis&pn=ESPetAdoption&cu=INR"
        alt="UPI QR Code"
      />
    </div>

  </div>
</div>
</div>
  );
}