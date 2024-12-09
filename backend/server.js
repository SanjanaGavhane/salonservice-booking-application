const express = require("express");
const dotenv = require("dotenv");
//const path = require("path");
const cors = require("cors");
const bodyParser = require("body-parser");
const connectDB = require("./config/db");
const bookingRoutes = require("./routes/bookingRoutes"); // Import routes
const authRoutes = require("./routes/authRoutes");
//const serviceRoutes = require("./routes/serviceRoutes");

dotenv.config(); // Load environment variables
connectDB(); // Connect to MongoDB

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Test route
app.get("/", (req, res) => res.send("Salon Booking API is running!"));
app.use("/api/bookings", bookingRoutes);

app.use("/api", authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
