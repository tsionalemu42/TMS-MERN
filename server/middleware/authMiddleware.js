// const jwt = require("jsonwebtoken");

// exports.authMiddleware = (req, res, next) => {
//   const token = req.header("Authorization");

//   if (!token) return res.status(401).json({ message: "Unauthorized - No token provided" });

//   try {
//     const decoded = jwt.verify(token, "your_secret_key");
//     req.user = decoded;
//     next();
//   } catch (error) {
//     res.status(401).json({ message: "Unauthorized - Invalid token" });
//   }
// };
require("dotenv").config();
const jwt = require("jsonwebtoken");

exports.authMiddleware = (req, res, next) => {
  const authHeader = req.header("Authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ message: "Unauthorized - No token provided" });
  }

  const token = authHeader.split(" ")[1]; // Extract the token from the authorization header

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY); // Verify the token with the secret key
    req.user = decoded; // Attach decoded user to the request object
    next(); // Proceed to the next middleware/route handler
  } catch (error) {
    res.status(401).json({ message: "Unauthorized - Invalid token" });
  }
};
