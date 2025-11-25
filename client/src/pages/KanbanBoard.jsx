import { useEffect, useState } from "react";
import { api } from "../api";
import TaskColumn from "../components/TaskColumn";
import AddTaskModal from "../components/AddTaskModal";

export default function KanbanBoard() {
  const [tasks, setTasks] = useState({
    "To Do": [],
    "In Progress": [],
    Done: [],
  });

  const [openModal, setOpenModal] = useState(false);

  const fetchTasks = async () => {
    const { data } = await api.get("/");
    setTasks(data);
  };

  const createTask = async ({ title, description }) => {
    await api.post("/", { title, description });
    fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Kanban Board</h1>

      <button onClick={() => setOpenModal(true)}>+ Add Task</button>

      <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
        {Object.keys(tasks).map((status) => (
          <TaskColumn
            key={status}
            title={status}
            tasks={tasks[status]}
            refresh={fetchTasks}
          />
        ))}
      </div>

      <AddTaskModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSubmit={createTask}
      />
    </div>
  );
}
