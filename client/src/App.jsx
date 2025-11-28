import { useEffect, useState } from "react";
import TaskColumn from "./components/TaskColumn";
import AddTaskModal from "./components/AddTaskModal";

import { getTasks, createTask, updateTask, deleteTask } from "./api/taskApi";

function App() {
  const [tasks, setTasks] = useState({
    "To Do": [],
    "In Progress": [],
    Done: [],
  });

  const [openModal, setOpenModal] = useState(false);

  const loadTasks = async () => {
    const res = await getTasks();
    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleAdd = async (data) => {
    await createTask(data);
    setOpenModal(false);
    loadTasks();
  };

  const handleUpdate = async (id, data) => {
    await updateTask(id, data);
    loadTasks();
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    loadTasks();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-purple-100 p-8">
      <h1 className="text-4xl font-extrabold text-center text-purple-700 drop-shadow mb-8">
        Task Management Board
      </h1>

      <div className="flex justify-center mb-6">
        <button
          onClick={() => setOpenModal(true)}
          className="
            px-5 py-2 
            bg-pink-300 text-purple-800 
            font-semibold
            rounded-xl shadow-md
            hover:bg-pink-400 active:scale-95 
            transition
          "
        >
          + Add Task
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <TaskColumn
          title="To Do"
          tasks={tasks["To Do"]}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />

        <TaskColumn
          title="In Progress"
          tasks={tasks["In Progress"]}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />

        <TaskColumn
          title="Done"
          tasks={tasks["Done"]}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      </div>

      <AddTaskModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        onSubmit={handleAdd}
      />
    </div>
  );
}

export default App;
