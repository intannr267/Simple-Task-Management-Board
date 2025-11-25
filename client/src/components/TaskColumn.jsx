import TaskCard from "./TaskCard";

export default function TaskColumn({ title, tasks, onUpdate, onDelete }) {
  return (
    <div
      style={{
        width: "70%",
        background: "linear-gradient(135deg, #FFF0F6, #F8EAFE)", 
        padding: 16,
        borderRadius: 16,
        border: "1.5px solid #FAD7E8",
        boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
      }}
    >
      <h2
        style={{
          color: "#B05CBF", 
          fontWeight: "700",
          fontSize: "18px",
          marginBottom: 12,
          textAlign: "center",
        }}
      >
        {title}
      </h2>

      {tasks.length === 0 && (
        <p
          style={{
            opacity: 0.6,
            color: "#9A6AA3",
            textAlign: "center",
            marginTop: 8,
          }}
        >
          No tasks here 
        </p>
      )}

      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
