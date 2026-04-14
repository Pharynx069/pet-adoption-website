import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import "./AuthModel.css";

export default function AuthModel({ show, handleClose, mode }) {
  const [modeState, setModeState] = useState("signup");
  const [loading, setLoading] = useState(false);
  const [animate, setAnimate] = useState(false);
  const [message, setMessage] = useState(null);

  const [welcomeUser, setWelcomeUser] = useState("");
  const [typingText, setTypingText] = useState("");
  const [fadeOut, setFadeOut] = useState(false);

  const [form, setForm] = useState({
    user: "",
    email: "",
    psw: "",
    confirmPassword: "",
    phone: "",
    aadhar: "",
    otp: "",
  });

  const userRef = useRef(null);
  const emailRef = useRef(null);
  const passRef = useRef(null);
  const confirmRef = useRef(null);
  const phoneRef = useRef(null);
  const aadharRef = useRef(null);
  const otpRef = useRef(null);

  // RESET MODAL
  useEffect(() => {
    if (!show) {
      setModeState("signup");
      setTypingText("");
      setWelcomeUser("");
      setFadeOut(false);

      setForm({
        user: "",
        email: "",
        psw: "",
        confirmPassword: "",
        phone: "",
        aadhar: "",
        otp: "",
      });

      setMessage(null);
      setLoading(false);
    }
  }, [show]);

  // WELCOME TYPING EFFECT
  useEffect(() => {
    if (!welcomeUser) return;

    const line1 = `Welcome ${welcomeUser}`;
    const line2 = `*ੈ✩‧₊˚༺☆༻*ੈ✩‧₊˚ ⸜(｡˃ ᵕ ˂ )⸝♡🐾`;

    const text = `${line1}\n${line2}`;

    let index = 0;

    const interval = setInterval(() => {
      setTypingText(text.slice(0, index));
      index++;

      if (index > text.length) {
        clearInterval(interval);

        setTimeout(() => {
          setFadeOut(true);
          setTimeout(() => window.location.reload(), 900);
        }, 1200);
      }
    }, 60);

    return () => clearInterval(interval);
  }, [welcomeUser]);

  const showMessage = (text, type = "success") => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 4000);
  };

  const switchMode = (newMode) => {
    setAnimate(true);

    setTimeout(() => {
      setModeState(newMode);
      setAnimate(false);
      setMessage(null);
    }, 300);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "aadhar")
      return setForm({
        ...form,
        aadhar: value.replace(/\D/g, "").slice(0, 12),
      });

    if (name === "phone")
      return setForm({
        ...form,
        phone: value.replace(/\D/g, "").slice(0, 10),
      });

    if (name === "otp")
      return setForm({
        ...form,
        otp: value.replace(/\D/g, "").slice(0, 6),
      });

    setForm({ ...form, [name]: value });
  };

  const handleKeyDown = (e, field) => {
    if (e.key !== "Enter") return;

    e.preventDefault();

    if (field === "user") emailRef.current?.focus();

    else if (field === "email") passRef.current?.focus();

    else if (field === "psw") {
      if (modeState === "signup") confirmRef.current?.focus();
      else if (modeState === "login") handleLogin();
    }

    else if (field === "confirm") phoneRef.current?.focus();

    else if (field === "phone") aadharRef.current?.focus();

    else if (field === "aadhar") handleSignup();

    else if (field === "otp") handleVerifyOtp();
  };

  // SIGNUP
  const handleSignup = async () => {
    if (
      !form.user ||
      !form.email ||
      !form.psw ||
      !form.confirmPassword ||
      !form.phone ||
      !form.aadhar
    )
      return showMessage("Please fill all fields", "error");

    if (!/\S+@\S+\.\S+/.test(form.email))
      return showMessage("Enter valid email", "error");

    if (form.psw.length < 8)
      return showMessage("Password must be at least 8 characters", "error");

    if (form.psw !== form.confirmPassword)
      return showMessage("Passwords do not match", "error");

    if (form.phone.length !== 10)
      return showMessage("Phone must be 10 digits", "error");

    if (form.aadhar.length !== 12)
      return showMessage("Aadhar must be 12 digits", "error");

    try {
      setLoading(true);

      await axios.post("http://localhost:5000/api/auth/signup", {
        user: form.user,
        email: form.email,
        psw: form.psw,
        phone: form.phone,
        aadhar: form.aadhar,
      });

      showMessage("OTP sent successfully 📩");
      setModeState("otp-signup");

      setTimeout(() => otpRef.current?.focus(), 200);
    } catch (err) {
      showMessage(err.response?.data?.message || "Signup error", "error");
    } finally {
      setLoading(false);
    }
  };

  // LOGIN
  const handleLogin = async () => {
    if (!form.email || !form.psw)
      return showMessage("Enter email and password", "error");

    try {
      setLoading(true);

      await axios.post("http://localhost:5000/api/auth/login", {
        email: form.email,
        psw: form.psw,
      });

      showMessage("OTP sent successfully 📩");
      setModeState("otp-login");

      setTimeout(() => otpRef.current?.focus(), 200);
    } catch (err) {
      showMessage(err.response?.data?.message || "Login error", "error");
    } finally {
      setLoading(false);
    }
  };

  // VERIFY OTP
  const handleVerifyOtp = async () => {
    if (form.otp.length !== 6)
      return showMessage("OTP must be 6 digits", "error");

    try {
      setLoading(true);

      const endpoint =
        modeState === "otp-login" ? "verify-login-otp" : "verify-otp";

      const res = await axios.post(
        `http://localhost:5000/api/auth/${endpoint}`,
        {
          email: form.email,
          otp: form.otp,
        }
      );

      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));

        const username = res.data.user?.user || form.user;

        localStorage.setItem("welcomeUser", username);

        setWelcomeUser(username);
      } else {
        showMessage("Account verified successfully 🎉");
        switchMode("login");
      }
    } catch (err) {
      showMessage(err.response?.data?.message || "Invalid OTP", "error");
    } finally {
      setLoading(false);
    }
  };

  if (!show) return null;

  return (
    <div
      className={`auth-overlay ${
        mode === "dark" ? "overlay-dark" : "overlay-light"
      } ${fadeOut ? "fade-out" : ""}`}
    >
      <div
        className={`auth-modal-horizontal glass-card ${
          mode === "dark" ? "dark-modal" : "light-modal"
        }`}
      >
        {typingText ? (
          <div
            className="welcome-box"
            style={{
              textAlign: "center",
              whiteSpace: "pre-line",
              width: "100%",
            }}
          >
            <h2>{typingText}</h2>

            <div className="paw-loader">🐾 ≽^• ˕ • ྀི≼🐾</div>
          </div>
        ) : (
          <>
            <div className="auth-side">
              <h2>
                {modeState === "login"
                  ? "Welcome Back!"
                  : "Join Our Community!"}
              </h2>

              <p>
                {modeState === "login"
                  ? "Login to continue your adoption journey."
                  : "Create an account and adopt your new best friend."}
              </p>

              {modeState === "login" ? (
                <button onClick={() => switchMode("signup")}>
                  Create Account
                </button>
              ) : (
                <button onClick={() => switchMode("login")}>
                  Login Instead
                </button>
              )}
            </div>

            <div className={`auth-form ${animate ? "fade-out" : "fade-in"}`}>
              <h3>
                {modeState === "signup"
                  ? "Signup"
                  : modeState === "login"
                  ? "Login"
                  : "Verify OTP"}
              </h3>

              {message && (
                <div className={`status ${message.type}`}>
                  {message.text}
                </div>
              )}

              {modeState === "signup" && (
                <>
                  <input
                    ref={userRef}
                    name="user"
                    placeholder="Username"
                    value={form.user}
                    onChange={handleChange}
                    onKeyDown={(e) => handleKeyDown(e, "user")}
                  />

                  <input
                    ref={emailRef}
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    onKeyDown={(e) => handleKeyDown(e, "email")}
                  />

                  <input
                    ref={passRef}
                    type="password"
                    name="psw"
                    placeholder="Password"
                    value={form.psw}
                    onChange={handleChange}
                    onKeyDown={(e) => handleKeyDown(e, "psw")}
                  />

                  <input
                    ref={confirmRef}
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    onKeyDown={(e) => handleKeyDown(e, "confirm")}
                  />

                  <input
                    ref={phoneRef}
                    name="phone"
                    placeholder="Phone"
                    value={form.phone}
                    onChange={handleChange}
                    onKeyDown={(e) => handleKeyDown(e, "phone")}
                  />

                  <input
                    ref={aadharRef}
                    name="aadhar"
                    placeholder="Aadhar"
                    value={form.aadhar}
                    onChange={handleChange}
                    onKeyDown={(e) => handleKeyDown(e, "aadhar")}
                  />
                </>
              )}

              {modeState === "login" && (
                <>
                  <input
                    ref={emailRef}
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    onKeyDown={(e) => handleKeyDown(e, "email")}
                  />

                  <input
                    ref={passRef}
                    type="password"
                    name="psw"
                    placeholder="Password"
                    value={form.psw}
                    onChange={handleChange}
                    onKeyDown={(e) => handleKeyDown(e, "psw")}
                  />
                </>
              )}

              {(modeState === "otp-login" ||
                modeState === "otp-signup") && (
                <input
                  ref={otpRef}
                  name="otp"
                  placeholder="Enter OTP"
                  value={form.otp}
                  onChange={handleChange}
                  onKeyDown={(e) => handleKeyDown(e, "otp")}
                />
              )}

              <button
                className="main-btn"
                disabled={loading}
                onClick={
                  modeState === "signup"
                    ? handleSignup
                    : modeState === "login"
                    ? handleLogin
                    : handleVerifyOtp
                }
              >
                {loading ? "Processing..." : "Continue"}
              </button>
            </div>
          </>
        )}

        <button className="close-btn" onClick={handleClose}>
          ✕
        </button>
      </div>
    </div>
  );
}