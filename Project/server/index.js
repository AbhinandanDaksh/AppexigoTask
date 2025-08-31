import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import {connect} from "./config/database.js";
import employeeRoutes from "./routes/employeeRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

dotenv.config();
connect();

const app = express();
app.use(cors());
app.use(express.json());



app.use('/api/admin', adminRoutes);
app.use("/api/employees", employeeRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(` Server running on port ${PORT}`));
