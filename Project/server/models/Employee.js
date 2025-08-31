
import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
  employeeId: { type: Number, unique: true }, 
  name: {
    type: String,
    required: true,
  },
  department: {
    type: String,
    required: true,
  },
  isDeleted: { type: Boolean, default: false },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Admin",
    required: true,
  }
}, { timestamps: true });


employeeSchema.pre("save", async function (next) {
  if (this.isNew) {
    const lastEmployee = await mongoose.model("Employee").findOne().sort({ employeeId: -1 });
    this.employeeId = lastEmployee ? lastEmployee.employeeId + 1 : 1001;
  }
  next();
});

const Employee = mongoose.models.Employee || mongoose.model("Employee", employeeSchema);

export default Employee;
