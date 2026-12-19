import { useState } from "react";

function TodoForm({ onAddTodo }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function addItem(e) {
    e.preventDefault();

    if (!title.trim() && !description.trim()) return;

    const data = {
      title: title.trim(),
      desc: description.trim(),
      id: crypto.randomUUID(),
    };

    onAddTodo(data);
    setTitle("");
    setDescription("");
  }

  return (
    <form onSubmit={addItem} className="form">
      <div className="textBox">
        <p>Title:</p>
        <input
          type="text"
          className="box-1"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
      <div className="textBox">
        <p>Description:</p>
        <input
          type="text"
          className="box-2"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <button>Add</button>
    </form>
  );
}

export default TodoForm;
