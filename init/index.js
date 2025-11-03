
// Connect to MongoDB using Mongoose
const mongoose = require("mongoose");
const initData=require("./data.js");
const Listing = require("../models/listing.js");

main()
  .then(() => {
    console.log("Connection to MongoDB successful");
  })
  .catch((err) => {
    console.log(err); // Log connection errors
  });

// Async function to establish the MongoDB connection
async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust"); // Database name is "whatsapp"
}

const initDB = async () => {
  try {
      await Listing.deleteMany({}); // Delete all existing data

      // Add an `owner` field to each object in the initData array
      const updatedData = initData.data.map(obj => ({
          ...obj,
          owner: "6782a63b1eca10406af38169"
      }));

      // Insert updated data into the database
      await Listing.insertMany(updatedData);
      console.log("Data inserted successfully");
  } catch (error) {
      console.error("Error initializing the database:", error);
  }
};


initDB();