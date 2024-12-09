const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  bookingId: {
    type: String,
    unique: true,
    default: () => new mongoose.Types.ObjectId().toString(), // Automatically generate a unique ID
  },
  serviceName: String,
  price: String,
  date: String,
  time: String,
  email: String,
});

module.exports = mongoose.model("Booking", bookingSchema);
