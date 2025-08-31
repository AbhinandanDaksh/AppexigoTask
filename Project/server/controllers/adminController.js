
const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");
const {generateToken} = require("../helpers/jwt"); 

exports.adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(req.body);

    if (!email || !password) {
      return res.send({
        statusCode: 400,
        success: false,
        message: "Email and Password are required",
        result: {}
      });
    }

    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.send({
        statusCode: 404,
        success: false,
        message: "Admin not found",
        result: {}
      });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.send({
        statusCode: 401,
        success: false,
        message: "Invalid credentials",
        result: {}
      });
    }

    const token = generateToken({ id: admin._id, role: "admin" });
    admin.token = token;
    await admin.save();

    res.send({
      statusCode: 200,
      success: true,
      message: "Login successful",
      result: {
        admin: {
          id: admin._id,
          name: admin.name,
          token: admin.token,
        }
      }
    });
  } catch (error) {
    console.error("Error during admin login:", error);
    res.send({
      statusCode: 500,
      success: false,
      message: "Server error",
      result: {}
    });
  }
};
