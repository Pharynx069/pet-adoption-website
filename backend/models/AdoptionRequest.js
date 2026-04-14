const mongoose = require("mongoose");

const adoptionRequestSchema = new mongoose.Schema(
  {
    fullname: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      minlength: [2, "Full name must be at least 2 characters long"],
      maxlength: [100, "Full name cannot exceed 100 characters"],
    },

    user: {
      type: String,
      required: [true, "Username is required"],
      trim: true,
      minlength: [3, "Username must be at least 3 characters long"],
      maxlength: [50, "Username cannot exceed 50 characters"],
    },

    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
      match: [/^[0-9]{10}$/, "Phone number must be exactly 10 digits"],
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"],
    },

    aadhaar: {
      type: String,
      required: [true, "Aadhaar number is required"],
      trim: true,
      match: [/^[0-9]{12}$/, "Aadhaar number must be exactly 12 digits"],
    },

    reason: {
      type: String,
      required: [true, "Reason is required"],
      trim: true,
      minlength: [10, "Reason must be at least 10 characters long"],
      maxlength: [1000, "Reason cannot exceed 1000 characters"],
    },

    familyDetails: {
      type: String,
      required: [true, "Family details are required"],
      trim: true,
      minlength: [5, "Family details must be at least 5 characters long"],
      maxlength: [1000, "Family details cannot exceed 1000 characters"],
    },

    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("AdoptionRequest", adoptionRequestSchema);