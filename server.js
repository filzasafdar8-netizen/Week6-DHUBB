const express = require("express");
const csrf = require("csurf");
const cookieParser = require("cookie-parser");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const cors = require("cors");

const app = express();

// Middlewares
app.use(express.json());
app.use(cookieParser());

// Security Headers
app.use(helmet());

// Enable CORS (only allow specific origin)
app.use(
  cors({
    origin: "http://localhost:3000", // change this to your frontend URL if needed
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "x-csrf-token"],
  })
);

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 50, // limit each IP to 50 requests per windowMs
  message: "Too many requests from this IP, please try again after 15 minutes",
});
app.use(limiter);

// CSRF Protection
const csrfProtection = csrf({ cookie: true });

// Test route
app.get("/", (req, res) => {
  res.send("Week 6 Secure API Running");
});

// Get CSRF Token
app.get("/get-token", csrfProtection, (req, res) => {
  res.json({ csrfToken: req.csrfToken() });
});

// Protected POST route
app.post("/submit", csrfProtection, (req, res) => {
  res.json({ message: "CSRF token valid ✅ Request accepted" });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});