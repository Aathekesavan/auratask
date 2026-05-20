const mongoose = require('mongoose');
require('dotenv').config();

const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/taskmanager";

console.log("Attempting direct diagnostic connection to MongoDB...");
console.log("URI (masked password): " + uri.replace(/:([^@:]+)@/, ':******@'));

mongoose.connect(uri)
  .then(() => {
    console.log("SUCCESS: Connected to MongoDB Atlas successfully!");
    process.exit(0);
  })
  .catch(err => {
    console.error("FAILURE: Database Connection Error Detail:");
    console.error("Error Name:", err.name);
    console.error("Error Message:", err.message);
    console.error("Error Stack:", err.stack);
    process.exit(1);
  });
