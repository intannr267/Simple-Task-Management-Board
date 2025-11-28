const { Task } = require("../models");

// CREATE TASK
exports.createTask = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title) return res.status(400).json({ error: "Title is required" });

    const task = await Task.create({
      title,
      description: description ?? "-",
      status: "To Do",
    });

    return res.status(201).json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// GET ALL TASKS (GROUPED)
exports.listTasks = async (req, res) => {
  try {
    const tasks = await Task.findAll({
      order: [["createdAt", "ASC"]],
    });

    const grouped = {
      "To Do": [],
      "In Progress": [],
      Done: [],
    };

    tasks.forEach((task) => {
      if (grouped[task.status]) {
        grouped[task.status].push(task);
      }
    });

    res.json(grouped);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// UPDATE TASK
exports.updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    const task = await Task.findByPk(id);
    if (!task) return res.status(404).json({ error: "Task not found" });

    const validStatus = ["To Do", "In Progress", "Done"];
    if (status && !validStatus.includes(status))
      return res.status(400).json({ error: "Invalid status" });

    await task.update({
      title: title ?? task.title,
      description: description ?? task.description,
      status: status ?? task.status,
    });

    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// DELETE TASK
exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await Task.findByPk(id);
    if (!task) return res.status(404).json({ error: "Task not found" });

    await task.destroy();
    res.json({ message: "Task deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
};
