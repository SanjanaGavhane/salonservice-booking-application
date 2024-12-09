const Booking = require("../models/bookings");

// Create a new booking (POST API)
const createBooking = async (req, res) => {
  try {
    //  email is sent in the request body or extracted from sessionStorage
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
      email, // Store email in the booking record instead of userId
    });

    // Save the booking to the database
    const savedBooking = await newBooking.save();

    // Return a response with message and savedBooking details
    res.status(201).json({
      message: "Booking created successfully", // Message indicating successful booking
      savedBooking: savedBooking, // The saved booking details
    });
  } catch (err) {
    console.error("Error creating booking:", err);
    res.status(500).json({
      error: "Failed to create booking", // Generic error message
      details: err.message, // Specific error message for debugging
    });
  }
};

// Get all bookings (GET API)
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.status(200).json(bookings);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch bookings", err });
  }
};

// PUT API to update a booking
const updateBooking = async (req, res) => {
  try {
    const { bookingId } = req.params; // Get bookingId from URL parameter
    const updatedData = req.body; // Get updated data from request body
    console.log("updated body", updatedData); // Log the incoming request body

    // Find booking by bookingId and update it with the new data
    const updatedBooking = await Booking.findOneAndUpdate(
      { bookingId: bookingId }, // Find by bookingId
      updatedData, // New data to update
      { new: true } // Return the updated document
    );

    // If no booking found
    if (!updatedBooking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // Return the updated booking
    res.status(200).json(updatedBooking);
  } catch (err) {
    res
      .status(500)
      .json({ error: "Failed to update booking", details: err.message });
  }
};

// DELETE API to delete a booking
const deleteBooking = async (req, res) => {
  try {
    const { bookingId } = req.params; // Get bookingId from URL parameter

    // Find the booking by bookingId and delete it
    const deletedBooking = await Booking.findOneAndDelete({
      bookingId: bookingId,
    });

    // If no booking found
    if (!deletedBooking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    // Return a success message
    res.status(200).json({ message: "Booking deleted successfully" });
  } catch (err) {
    res
      .status(500)
      .json({ error: "Failed to delete booking", details: err.message });
  }
};

module.exports = {
  createBooking,
  getAllBookings,
  updateBooking,
  deleteBooking,
};
