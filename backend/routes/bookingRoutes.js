const express = require("express");
const router = express.Router();
const Booking = require("../models/bookings");

// Create a new booking (POST)
router.post("/", async (req, res) => {
  try {
    const { serviceName, price, date, time, email } = req.body;

    // Validate input fields
    if (!serviceName || !price || !date || !time || !email) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Create a new booking object
    const newBooking = new Booking({
      serviceName,
      price,
      date,
      time,
      email, // Use email from request
    });

    // Save the booking to the database
    const savedBooking = await newBooking.save();

    res
      .status(201)
      .json({ message: "Booking created successfully", savedBooking });
  } catch (error) {
    console.error("Error creating booking:", error);
    res.status(500).json({ message: "Server error", error });
  }
});

// Get all bookings (GET)
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.status(200).json(bookings);
  } catch (error) {
    console.error("Error fetching bookings:", error);
    res.status(500).json({ message: "Server error", error });
  }
});

// Update a booking (PUT) - Using bookingId instead of _id
router.put("/:bookingId", async (req, res) => {
  try {
    const { serviceName, price, date, time } = req.body;

    // Validate fields
    if (!serviceName || !price || !date || !time) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Find and update booking by bookingId
    const updatedBooking = await Booking.findOneAndUpdate(
      { bookingId: req.params.bookingId }, // Use bookingId in query
      { serviceName, price, date, time },
      { new: true }
    );

    // If no booking found
    if (!updatedBooking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json({ message: "Booking updated", updatedBooking });
  } catch (error) {
    console.error("Error updating booking:", error);
    res.status(500).json({ message: "Server error", error });
  }
});

// Delete a booking (DELETE) - Using bookingId instead of _id
router.delete("/:bookingId", async (req, res) => {
  try {
    // Delete booking by bookingId
    const deletedBooking = await Booking.findOneAndDelete({
      bookingId: req.params.bookingId,
    });

    // If no booking found
    if (!deletedBooking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.status(200).json({ message: "Booking deleted" });
  } catch (error) {
    console.error("Error deleting booking:", error);
    res.status(500).json({ message: "Server error", error });
  }
});

module.exports = router;
