import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import userModel from "./models/userModel.js";
import lecturerModel from "./models/lecturerModel.js";
import lecturerModel from "./models/lecturerModel.js";

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("Database Connected");
  } catch (error) {
    console.error("Database connection failed:", error.message);
    process.exit(1);
  }
};

const seedData = async () => {
  await connectDB();

  // Clear existing data
  await userModel.deleteMany({});
  await lecturerModel.deleteMany({});

  // Insert sample users
  await userModel.insertMany([
    {
      name: "Admin User",
      email: "admin@gmail.com",
      password: bcrypt.hashSync("admin12345", 10), // hashed
      gender: "Female",
      phone: "0771234567",
    },
    {
      name: "Test Patient",
      email: "patient@gmail.com",
      password: bcrypt.hashSync("patient123", 10),
      gender: "Male",
      phone: "0777654321",
    },
  ]);

  // Insert sample doctors
 await lecturerModel.insertMany([
  {
    name: "Dr. John Smith",
    email: "lecturer@gmail.com",
    password: bcrypt.hashSync("lecturer123", 10),
    image: "lecturer1.jpg",
    speciality: "Cardiology",
    degree: "MBChB",
    experience: "10 years",
    about: "Experienced cardiologist specializing in heart health.",
    fees: 100,
    address: { line1: "Harare Central Hospital", line2: "" }, // object
    date: Date.now(), // number (timestamp)
  },
  {
    name: "Dr. Jane Doe",
    email: "lecturer2@gmail.com",
    password: bcrypt.hashSync("lecturer123", 10),
    image: "lecturer2.jpg",
    speciality: "Lecturer",
    degree: "Masters Degree",
    experience: "5 years",
    about: "Lecturer for the department of Humanities and Arts.",
    fees: 80,
    address: { line1: "Arrupe Jesuit University", line2: "" }, // object
    date: Date.now(), // number (timestamp)
  }
]);


  console.log("Seed data inserted successfully");
  process.exit();
};

seedData();