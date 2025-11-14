const mongoose = require("mongoose");

async function connectDB(mongoURI) {
  try {
    mongoose.connect(process.env.MONGO_URI)
      .then(() => console.log('✅ MongoDB Connected'))
      .catch(err => console.error('❌ MongoDB Connection Error:', err));
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error.message);
    process.exit(1);
  }
}

module.exports = connectDB;
