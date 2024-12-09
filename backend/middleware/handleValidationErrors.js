const { validationResult } = require("express-validator");

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const message = errors.array()[0].msg; // Get the first error message only
    return res.status(400).json({ message }); // Send only the message
  }
  next();
};
module.exports = handleValidationErrors;
