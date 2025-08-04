import jwt from "jsonwebtoken";

export const generateToken = (userId, res) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
  res.cookie("jwt", token, {
    httpOnly: true, // Prevents JS from accessing the cookie (XSS protection)
    sameSite: "Strict", // Prevents CSRF (set to "Lax" or "None" depending on need)
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in milliseconds
    secure: process.env.NODE_ENV !== "development",
  });
  return token;
};
