const express = require("express");
const taskRoutes = require("./routes/taskRoutes");

function createApp(models) {
  const app = express();

  app.use(express.json());

  app.set("models", models);

  app.use("/api/task", taskRoutes);

  app.get("/", (req, res) => {
    res.json({
      message: "Success",
      statuscode: 202,
    });
  });

  app.use((req, res) => {
    res.status(404).json({ error: "Not Found" });
  });

  return app;
}

module.exports = createApp;
