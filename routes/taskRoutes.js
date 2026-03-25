const express = require("express");
const router = express.Router();

const { assignTask } = require("../controllers/taskController");

router.post("/", assignTask);

module.exports = router;