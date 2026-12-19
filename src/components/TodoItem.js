import CloseIcon from "@mui/icons-material/Close";

function TodoItem({ todo, onDeleteTodo }) {
  const inputId = `cbx-${todo.id}`;

  return (
    <li className="list checkbox-wrapper-15">
      <button
        type="button"
        className="closeButton"
        aria-label={`Delete ${todo.title}`}
        onClick={() => onDeleteTodo(todo.id)}
      >
        <CloseIcon sx={{ fontSize: 30, color: "#f32170" }} />
      </button>
      <input
        className="inp-cbx"
        id={inputId}
        type="checkbox"
        style={{ display: "none" }}
      />
      <label className="cbx" htmlFor={inputId}>
        <span>
          <svg style={{ width: "12px", height: "9px", viewBox: "0 0 12 9" }}>
            <polyline points="1 5 4 8 11 1"></polyline>
          </svg>
        </span>
      </label>
      <h3>{todo.title}</h3>
      <p>{todo.desc}</p>
    </li>
  );
}

export default TodoItem;
