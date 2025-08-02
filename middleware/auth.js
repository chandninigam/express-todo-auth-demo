const jwt = require("jsonwebtoken");

async function authCheck(req, res, next) {
  const token = req.headers.authorization;
  console.log("DEBUG", { token });
  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Authorisation token is missing",
    });
  }

  const tokenString = token.replace("Bearer ", "");
  try {
    const user = jwt.verify(tokenString, process.env.JWT_SECRET);
    req.user = {
      id: user.userid,
    };
  } catch (error) {
    return res.status(401).json({ success: false, message: "Invalid Token" });
  }

  next();
}

module.exports = authCheck;
