const Employee = require("../models/Employee");
const Task = require("../models/Task");
const mongoose = require("mongoose");
exports.addEmployee = async (req, res) => {

  try {

    const { name, email, department } = req.body;

    // 1️⃣ Required Field Validation
    if (!name || !email || !department) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    // 2️⃣ Email Format Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format"
      });
    }

    // 3️⃣ Check Email Already Exists
    const existingEmployee = await Employee.findOne({ email });

    if (existingEmployee) {
      return res.status(409).json({
        success: false,
        message: "Employee with this email already exists"
      });
    }

    // 4️⃣ Create Employee
    const employee = new Employee({
      name,
      email,
      department
    });

    await employee.save();

    // 5️⃣ Success Response
    res.status(201).json({
      success: true,
      message: "Employee created successfully",
      data: employee
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message
    });

  }

};

exports.getEmployeeWithTasks = async (req, res) => {

  try {

    const { id } = req.params;

    let employee;

    // Check if parameter is MongoDB ObjectId
    if (mongoose.Types.ObjectId.isValid(id)) {

      employee = await Employee.findById(id);

    } else {

      // Search by name (case insensitive)
      employee = await Employee.findOne({
        name: { $regex: id, $options: "i" }
      });

    }

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: "Employee not found"
      });
    }

    const tasks = await Task.find({
      employeeId: employee._id
    });

    res.status(200).json({
      success: true,
      employee,
      tasks
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};
exports.getAllEmployee = async (req, res) => {

  try {

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;

    const skip = (page - 1) * limit;

    const employees = await Employee.find()
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await Employee.countDocuments();

    res.json({
      employees,
      total,
      page,
      pages: Math.ceil(total / limit)
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

};