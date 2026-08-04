const express = require("express");
const Employee = require("../models/Employee");
const { protect } = require("../middleware/auth");

const router = express.Router();

// All employee routes require a logged-in user
router.use(protect);

// @route   GET /api/employees?search=keyword
// @desc    Get all employees, optionally filtered by a search keyword
//          (matches name, email, department, or designation)
router.get("/", async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};

    if (search) {
      const regex = new RegExp(search, "i");
      query = {
        $or: [
          { fullName: regex },
          { email: regex },
          { department: regex },
          { designation: regex },
          { phoneNumber: regex },
        ],
      };
    }

    const employees = await Employee.find(query).sort({ createdAt: -1 });
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/employees/:id
// @desc    Get a single employee by id
router.get("/:id", async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }
    res.json(employee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/employees
// @desc    Create a new employee record
router.post("/", async (req, res) => {
  try {
    const { fullName, email, phoneNumber, department, designation } = req.body;

    if (!fullName || !email || !phoneNumber || !department || !designation) {
      return res.status(400).json({ message: "Please fill in all fields" });
    }

    const existing = await Employee.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "An employee with this email already exists" });
    }

    const employee = await Employee.create({
      fullName,
      email,
      phoneNumber,
      department,
      designation,
    });

    res.status(201).json(employee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/employees/:id
// @desc    Update an existing employee record
router.put("/:id", async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    const { fullName, email, phoneNumber, department, designation } = req.body;

    employee.fullName = fullName ?? employee.fullName;
    employee.email = email ?? employee.email;
    employee.phoneNumber = phoneNumber ?? employee.phoneNumber;
    employee.department = department ?? employee.department;
    employee.designation = designation ?? employee.designation;

    const updated = await employee.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE /api/employees/:id
// @desc    Delete an employee record
router.delete("/:id", async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }
    await employee.deleteOne();
    res.json({ message: "Employee removed", id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
