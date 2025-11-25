import { useState } from "react";

export default function AddTaskModal({ open, onClose, onSubmit }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  if (!open) return null;

  const handleSubmit = () => {
    onSubmit({ title, description: desc });
    setTitle("");
    setDesc("");
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.18)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backdropFilter: "blur(2px)",
      }}
    >
      <div
        style={{
          background: "#FFF6FA",
          padding: 20,
          width: 320,
          borderRadius: 16,
          boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
          border: "1.5px solid #FFE3F1",
          color: "#4A3B47", 
        }}
      >
        <h3
          style={{
            margin: 0,
            color: "#B05CBF",
            fontWeight: "700",
            fontSize: "18px",
            textAlign: "center",
          }}
        >
          Add Task 
        </h3>

        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            width: "100%",
            marginTop: 12,
            padding: "10px 12px",
            borderRadius: 10,
            border: "1.5px solid #F2CCE8",
            background: "#FFFFFF",
            outline: "none",
            color: "#4A3B47", 
          }}
        />

        <textarea
          placeholder="Description"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          style={{
            width: "100%",
            marginTop: 10,
            padding: "10px 12px",
            borderRadius: 10,
            border: "1.5px solid #F2CCE8",
            background: "#FFFFFF",
            minHeight: 70,
            outline: "none",
            color: "#4A3B47",
          }}
        />

        <div style={{ marginTop: 15, textAlign: "right" }}>
          <button
            onClick={handleSubmit}
            style={{
              padding: "8px 12px",
              background: "#FFB7D5",
              border: "none",
              borderRadius: 8,
              cursor: "pointer",
              color: "#4A3B47", // tidak putih
              fontWeight: 600,
            }}
          >
            Save
          </button>

          <button
            onClick={onClose}
            style={{
              padding: "8px 12px",
              background: "#D9D4FF",
              border: "none",
              borderRadius: 8,
              cursor: "pointer",
              marginLeft: 8,
              fontWeight: 600,
              color: "#4A3B47",
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
