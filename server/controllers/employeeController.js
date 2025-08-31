import Employee from "../models/Employee.js";


export const getEmployees = async (req, res) => {
  try {
    let { page = 1, limit = 10, search = "", department = "" } = req.query;

    page = parseInt(page);
    limit = parseInt(limit);

    let query = { isDeleted: false };

  
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { department: { $regex: search, $options: "i" } }
      ];
    }


    if (department) {
      query.department = department;
    }

   
    const totalEmployees = await Employee.countDocuments(query);

  
    const employees = await Employee.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.status(200).json({
      success: true,
      message: "Employees fetched successfully",
      pagination: {
        total: totalEmployees,
        page,
        limit,
        totalPages: Math.ceil(totalEmployees / limit),
        hasNextPage: page * limit < totalEmployees,
        hasPrevPage: page > 1,
      },
      result: employees,
    });
  } catch (error) {
    console.error("Error fetching employees:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching employees",
    });
  }
};



export const getEmployeeById = async (req, res) => {
  try {
    const { id } = req.params;

    const employee = await Employee.findById(id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Employee fetched successfully",
      result: employee,
    });
  } catch (error) {
    console.error("Error fetching employee:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching employee",
    });
  }
};


export const addEmployee = async (req, res) => {
  try {
    const { name, department } = req.body;

    if (!name || !department) {
      return res.status(400).json({
        success: false,
        message: "Name and Department are required",
      });
    }

    const employee = new Employee({
      name,
      department,
      createdBy: req.user.id, 
    });

    await employee.save();

    res.status(201).json({
      success: true,
      message: "Employee added successfully",
      result: employee,
    });
  } catch (error) {
    console.error("Error adding employee:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, department } = req.body;

    const employee = await Employee.findById(id);
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

 
    if (name) employee.name = name;
    if (department) employee.department = department;

    await employee.save();

    res.status(200).json({
      success: true,
      message: "Employee updated successfully",
      result: employee,
    });
  } catch (error) {
    console.error("Error updating employee:", error);
    res.status(500).json({
      success: false,
      message: "Server error while updating employee",
    });
  }
};


export const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const employee = await Employee.findById(id);
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    if (employee.isDeleted) {
      return res.status(400).json({
        success: false,
        message: "Employee already deleted",
      });
    }

  
    employee.isDeleted = true;
    await employee.save();

    res.status(200).json({
      success: true,
      message: "Employee soft deleted successfully",
    });
  } catch (error) {
    console.error("Error soft deleting employee:", error);
    res.status(500).json({
      success: false,
      message: "Server error while soft deleting employee",
    });
  }
};
