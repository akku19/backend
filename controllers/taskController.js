const Task = require("../models/Task");

exports.assignTask = async (req, res) => {

  try {

    const task = new Task(req.body);
    await task.save();

    res.status(201).json(task);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }

};