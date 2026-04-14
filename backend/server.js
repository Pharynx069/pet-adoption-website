// ================= IMPORTS =================
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const jwt = require("jsonwebtoken");

const app = express();

// ================= CONFIG =================
const JWT_SECRET = "supersecretkey"; // ⚠️ Move to .env in production
const PORT = 5000;
const MONGO_URI = "mongodb://127.0.0.1:27017/pet-adoption";

// ================= MIDDLEWARES =================
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ================= DATABASE CONNECTION =================
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
    process.exit(1);
  });

// ================= MODELS =================
const Pets = require("./models/Pets");
const User = require("./models/User");
const AdoptionRequest = require("./models/AdoptionRequest");

// ================= JWT AUTH MIDDLEWARE =================
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Authorization token is missing or invalid",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

// ================= PETS ROUTE =================
app.get("/api/pets", async (req, res) => {
  try {
    const page = Number.parseInt(req.query.page, 10) || 1;
    const limit = Number.parseInt(req.query.limit, 10) || 8;
    const search = req.query.search?.trim() || "";
    const type = req.query.type?.trim() || "";
    const skip = (page - 1) * limit;

    const query = {};

    if (search) {
      const searchRegex = new RegExp(search, "i");
      query.$or = [
        { name: searchRegex },
        { type: searchRegex },
        { gender: searchRegex },
        { status: searchRegex },
        { age: searchRegex },
      ];
    }

    if (type) {
      query.type = new RegExp(`^${type}$`, "i");
    }

    const total = await Pets.countDocuments(query);
    const pets = await Pets.find(query).skip(skip).limit(limit);

    res.status(200).json({
      pets,
      totalPages: total === 0 ? 1 : Math.ceil(total / limit),
      currentPage: page,
      totalResults: total,
    });
  } catch (err) {
    console.error("❌ Error fetching pets:", err);
    res.status(500).json({
      message: "Server error while fetching pets.",
    });
  }
});

// ================= GET LOGGED-IN USER =================
app.get("/api/users/me", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-psw");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json(user);
  } catch (err) {
    console.error("❌ User fetch error:", err);
    res.status(500).json({
      message: "Server error while fetching user data",
    });
  }
});

// ================= GET PET BY ID =================
app.get("/api/pets/:id", async (req, res) => {
  try {
    const pet = await Pets.findById(req.params.id);

    if (!pet) {
      return res.status(404).json({
        message: "Pet not found",
      });
    }

    res.status(200).json(pet);
  } catch (err) {
    console.error("❌ Error fetching pet:", err);
    res.status(500).json({
      message: "Server error while fetching pet details",
    });
  }
});

// ================= CREATE ADOPTION REQUEST =================
app.post("/api/adoption/request", authMiddleware, async (req, res) => {
  try {
    const {
      fullname,
      user,
      email,
      phone,
      aadhaar,
      reason,
      familyDetails,
    } = req.body;

    if (
      !fullname ||
      !user ||
      !email ||
      !phone ||
      !aadhaar ||
      !reason ||
      !familyDetails
    ) {
      return res.status(400).json({
        message: "All fields are required.",
      });
    }

    const existingRequest = await AdoptionRequest.findOne({ email });

    if (existingRequest) {
      return res.status(409).json({
        message: "An adoption request has already been submitted with this email.",
      });
    }

    const newRequest = new AdoptionRequest({
      fullname,
      user,
      email,
      phone,
      aadhaar,
      reason,
      familyDetails,
      status: "Pending",
    });

    await newRequest.save();

    res.status(201).json({
      message: "Adoption request submitted successfully.",
      request: newRequest,
    });
  } catch (err) {
    console.error("❌ Adoption request error:", err);
    res.status(500).json({
      message: "Server error while submitting adoption request.",
    });
  }
});

// ================= GET ALL ADOPTION REQUESTS =================
app.get("/api/adoption/requests", async (req, res) => {
  try {
    const requests = await AdoptionRequest.find().sort({ createdAt: -1 });

    res.status(200).json(requests);
  } catch (err) {
    console.error("❌ Error fetching adoption requests:", err);
    res.status(500).json({
      message: "Server error while fetching adoption requests.",
    });
  }
});

// ================= GET LOGGED-IN USER ADOPTION REQUEST =================
app.get("/api/adoption/my-request", authMiddleware, async (req, res) => {
  try {
    const userData = await User.findById(req.user.id).select("email");

    if (!userData) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const request = await AdoptionRequest.findOne({ email: userData.email });

    if (!request) {
      return res.status(404).json({
        message: "No adoption request found",
      });
    }

    res.status(200).json(request);
  } catch (err) {
    console.error("❌ Error fetching adoption request:", err);
    res.status(500).json({
      message: "Server error while fetching adoption request.",
    });
  }
});

// ================= AUTH ROUTES =================
const authRoutes = require("./routes/auth");
app.use("/api/auth", authRoutes);

// ================= DEFAULT ROUTE =================
app.get("/", (req, res) => {
  res.send("🚀 Pet Adoption API Running...");
});

// ================= SERVER START =================
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});