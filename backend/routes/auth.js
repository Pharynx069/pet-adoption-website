const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

/* =====================================================
   SIGNUP
===================================================== */
router.post("/signup", async (req, res) => {
  try {
    const { user, email, psw, phone, aadhar } = req.body;

    // check if username OR email already exists
    const existing = await User.findOne({
      $or: [{ user }, { email }]
    });

    if (existing) {
      return res.status(400).json({
        message: "Username or Email already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(psw, 10);

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    await User.create({
      user,
      email,
      psw: hashedPassword,
      phone,
      aadhar,
      OTP: otp,
      otpExpiry: Date.now() + 5 * 60 * 1000,
      isVerified: false
    });

    console.log("Signup OTP for", email, ":", otp);

    res.json({
      message: "OTP generated (check server console)"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Server error"
    });

  }
});


/* =====================================================
   VERIFY SIGNUP OTP
===================================================== */
router.post("/verify-otp", async (req, res) => {

  try {

    const { email, otp } = req.body;

    const existingUser = await User.findOne({ email });

    if (!existingUser) {
      return res.status(400).json({
        message: "User not found"
      });
    }

    if (
      existingUser.OTP !== otp ||
      existingUser.otpExpiry < Date.now()
    ) {
      return res.status(400).json({
        message: "Invalid or expired OTP"
      });
    }

    existingUser.isVerified = true;
    existingUser.OTP = undefined;
    existingUser.otpExpiry = undefined;

    await existingUser.save();

    res.json({
      message: "Account verified successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: "Server error"
    });

  }

});


/* =====================================================
   LOGIN STEP 1 (PASSWORD CHECK + GENERATE OTP)
===================================================== */
router.post("/login", async (req, res) => {

  try {

    const { email, psw } = req.body;

    const existingUser = await User.findOne({ email });

    if (!existingUser || !existingUser.isVerified) {
      return res.status(400).json({
        message: "Invalid credentials"
      });
    }

    const match = await bcrypt.compare(psw, existingUser.psw);

    if (!match) {
      return res.status(400).json({
        message: "Wrong password"
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    existingUser.OTP = otp;
    existingUser.otpExpiry = Date.now() + 5 * 60 * 1000;

    await existingUser.save();

    console.log("Login OTP for", existingUser.email, ":", otp);

    res.json({
      message: "Login OTP generated (check server console)"
    });

  } catch (error) {

    res.status(500).json({
      message: "Server error"
    });

  }

});


/* =====================================================
   VERIFY LOGIN OTP (FINAL STEP → RETURN TOKEN + USER)
===================================================== */
router.post("/verify-login-otp", async (req, res) => {

  try {

    const { email, otp } = req.body;

    const existingUser = await User.findOne({ email });

    if (!existingUser) {
      return res.status(400).json({
        message: "User not found"
      });
    }

    if (
      existingUser.OTP !== otp ||
      existingUser.otpExpiry < Date.now()
    ) {
      return res.status(400).json({
        message: "Invalid OTP"
      });
    }

    const token = jwt.sign(
      { id: existingUser._id },
      process.env.JWT_SECRET || "supersecretkey",
      { expiresIn: "1d" }
    );

    existingUser.OTP = undefined;
    existingUser.otpExpiry = undefined;

    await existingUser.save();

    res.json({
      token,
      user: {
        id: existingUser._id,
        user: existingUser.user,
        email: existingUser.email
      }
    });

  } catch (error) {

    res.status(500).json({
      message: "Server error"
    });

  }

});

module.exports = router;