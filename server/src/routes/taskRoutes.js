const express = require("express");
const router = express.Router();
const taskController = require("../../controllers/taskController");

// CREATE
router.post("/api/tasks", taskController.createTask);

// READ
router.get("/api/tasks", taskController.listTasks);

// UPDATE
router.put("/api/tasks/:id", taskController.updateTask);

// DELETE
router.delete("/api/tasks/:id", taskController.deleteTask);

module.exports = router;
