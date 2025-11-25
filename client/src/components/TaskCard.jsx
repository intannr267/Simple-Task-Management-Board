export default function TaskCard({ task, onUpdate, onDelete }) {
  const handleChange = (e) => {
    onUpdate(task.id, { status: e.target.value });
  };

  return (
    <div
      className="
        bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50
        p-4 rounded-2xl shadow-sm
        hover:shadow-md border border-pink-100
        transition
      "
    >
      <h4 className="font-semibold text-purple-700">{task.title}</h4>

      <p className="text-sm text-pink-700 mt-1">{task.description}</p>

      <select
        value={task.status}
        onChange={handleChange}
        className="
          mt-3 w-full p-2 rounded-xl
          bg-white text-purple-700
          border border-pink-200
          focus:ring-2 focus:ring-pink-300 focus:border-pink-300
          transition
        "
      >
        <option className="text-purple-700" value="To Do">
          To Do
        </option>
        <option className="text-purple-700" value="In Progress">
          In Progress
        </option>
        <option className="text-purple-700" value="Done">
          Done
        </option>
      </select>

      <button
        onClick={() => onDelete(task.id)}
        className="
          mt-3 w-full text-sm py-2
          bg-rose-400 text-white
          rounded-xl shadow
          hover:bg-rose-500 transition
          active:scale-95
        "
      >
        Delete
      </button>
    </div>
  );
}
