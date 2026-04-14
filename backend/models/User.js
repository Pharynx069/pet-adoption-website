const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

  user: {
    type: String,
    required: true,
    trim: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    validate: {
      validator: function (v) {
        return /^\S+@\S+\.\S+$/.test(v);
      },
      message: "Invalid email address"
    }
  },

  psw: {
    type: String,
    required: true
  },

  phone: {
    type: String,
    required: true,
    validate: {
      validator: function (v) {
        return /^\d{10}$/.test(v);
      },
      message: "Phone must be exactly 10 digits"
    }
  },

  aadhar: {
    type: String,
    required: true,
    validate: {
      validator: function (v) {
        return /^\d{12}$/.test(v);
      },
      message: "Aadhar must be 12 digits"
    }
  },

  isVerified: {
    type: Boolean,
    default: false
  },

  OTP: {
    type: String
  },

  otpExpiry: {
    type: Date
  }

}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);