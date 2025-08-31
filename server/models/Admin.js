
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const adminSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      default: "Admin",
    },
    email: {
      type: String,
      required: true,
      default: "",
    },
    password: {
      type: String,
      default: "",
    },
    token: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);


const Admin = mongoose.models.Admin || mongoose.model("Admin", adminSchema);
module.exports = Admin;


const createDefaultAdmin = async () => {
  try {
    const email = "Admin@gmail.com";
    const admin = await Admin.findOne({ email });
    if (admin) {
      console.log(" Admin already exists");
      return;
    }

    const password = "Admin@123";
    const enc_password = await bcrypt.hash(password, 10);

    const newAdmin = new Admin({
      name: "Abhinandan",
      email,
      password: enc_password,
    });

    await newAdmin.save();
    console.log(" Default Admin created successfully");
  } catch (error) {
    console.error(" Error creating admin:", error.message);
  }
};

createDefaultAdmin();
