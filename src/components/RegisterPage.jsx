import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./RegisterPage.css";

function RegisterPage({ mode }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullname: "",
    user: "",
    email: "",
    phone: "",
    psw: "",
    aadhaar: "",
    reason: "",
    familyDetails: "",
  });

  const [loading, setLoading] = useState(false);
  const [fetchingUser, setFetchingUser] = useState(true);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    const fetchUserDetails = async () => {
      try {
        const token = localStorage.getItem("token");
        const savedUser = JSON.parse(localStorage.getItem("user"));

        if (!token || !savedUser) {
          setFetchingUser(false);
          return;
        }

        setFormData((prev) => ({
          ...prev,
          fullname: savedUser.fullname || "",
          user: savedUser.user || "",
          email: savedUser.email || "",
          phone: savedUser.phone || "",
          aadhaar: savedUser.aadhar || savedUser.aadhaar || "",
        }));

        const response = await fetch("http://localhost:5000/api/users/me", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (response.ok) {
          setFormData((prev) => ({
            ...prev,
            fullname: data.fullname || prev.fullname,
            user: data.user || prev.user,
            email: data.email || prev.email,
            phone: data.phone || prev.phone,
            aadhaar: data.aadhar || data.aadhaar || prev.aadhaar,
          }));
        } else {
          console.error(data.message || "Failed to fetch user");
        }
      } catch (error) {
        console.error("Fetch user details error:", error);
      } finally {
        setFetchingUser(false);
      }
    };

    fetchUserDetails();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:5000/api/adoption/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Registration failed");
        setLoading(false);
        return;
      }

      alert("Registration successful!");
      navigate("/profile");
    } catch (error) {
      console.error("Registration error:", error);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`register-wrapper ${mode === "dark" ? "dark" : "light"}`}>
      <div className="register-card">
        <h2>Adoption Registration form</h2>

        {fetchingUser ? (
          <p>Loading user details...</p>
        ) : (
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="fullname"
              placeholder="Full Name"
              value={formData.fullname}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="user"
              placeholder="Username"
              value={formData.user}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="psw"
              placeholder="Password"
              value={formData.psw}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="aadhaar"
              placeholder="Aadhaar Number"
              value={formData.aadhaar}
              onChange={handleChange}
              required
            />

            <textarea
              name="reason"
              placeholder="Why do you want to adopt?"
              value={formData.reason}
              onChange={handleChange}
              rows="3"
              required
            />

            <textarea
              name="familyDetails"
              placeholder="Tell us about your family members"
              value={formData.familyDetails}
              onChange={handleChange}
              rows="3"
              required
            />

            <button type="submit" className="register-btn" disabled={loading}>
              {loading ? "Registering..." : "Register"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default RegisterPage;