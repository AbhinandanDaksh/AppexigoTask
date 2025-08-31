import express from "express";
import {
  getEmployees,
  getEmployeeById,
  addEmployee,
  updateEmployee,
  deleteEmployee,
} from "../controllers/employeeController.js";
import {verifyToken} from "../helpers/jwt.js";
const router = express.Router();

router.get("/", verifyToken,getEmployees);
router.get("/:id", verifyToken,getEmployeeById);
router.post("/",verifyToken, addEmployee);
router.put("/:id",verifyToken, updateEmployee);
router.delete("/:id",verifyToken, deleteEmployee);

export default router;
