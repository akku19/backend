const express = require("express");
const router = express.Router();

const {
  addEmployee,
  getEmployeeWithTasks,
  getAllEmployee
} = require("../controllers/employeeController");

router.post("/", addEmployee);
router.get("/:id", getEmployeeWithTasks);
router.get("/", getAllEmployee);   // 👈 for dropdown

module.exports = router;