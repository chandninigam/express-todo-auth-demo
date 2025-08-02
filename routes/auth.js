const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user");

router.post("/login", async (req, res) => {
  const email = req.body.email;
  const password = req.body.password;

  const user = await User.findOne({ email });
  if (!user) {
    return res
      .status(400)
      .json({ success: false, message: "User is not found" });
  }

  const isPasswordValid = bcrypt.compareSync(password, user.password);
  if (!isPasswordValid) {
    return res
      .status(400)
      .json({ success: false, message: "Password doesnot match" });
  }

  const token = jwt.sign({ userid: user._id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  return res.json({ success: true, token });
});

router.post("/register", async (req, res) => {
  try {
    console.log("JWT", process.env.JWT_SECRET);
    const plainPassword = req.body.password;
    const hashPass = bcrypt.hashSync(plainPassword, 12);

    const userPayload = {
      email: req.body.email,
      password: hashPass,
    };
    const user = new User(userPayload);
    await user.save();

    const token = jwt.sign({ userid: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    return res.json({ success: true, token });
  } catch (error) {
    const errMsg = error.errorResponse.errmsg;
    return res.json({ success: false, message: errMsg });
  }
});

module.exports = router;
