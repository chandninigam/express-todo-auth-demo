const mongoose = require("mongoose");

async function connectDatabase() {
  //   console.log("Debug", process.env.DB_URI);
  await mongoose.connect(process.env.DB_URI);
}

module.exports = {
  connectDatabase,
};
