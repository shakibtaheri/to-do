import { useState } from "react";
import "./queries.css";
const taskData = [
  {
    title: "react",
    desc: "review useReducer",
  },
  {
    title: "Germany",
    desc: "Horen",
  },
  {
    title: "English",
    desc: "Listening",
  },
  {
    title: "dissertation",
    desc: "season 4",
  },
];

function App() {
  const [data, setData] = useState([]);
  function handleAddItems(item) {
    setData((data) => [...data, item]);
  }
  console.log(data);
  return (
    <div className="App">
      <h1 className="header">Todo App</h1>
      <Form onHandleAddItems={handleAddItems} />
      <TaskList onAddData={data} />
    </div>
  );
}
function Form({ onHandleAddItems }) {
  const [title, setTitle] = useState("");
  const [description, setDescripption] = useState("");
  const id = crypto.randomUUID();
  function addItem(e) {
    e.preventDefault();
    const data = {
      title: title,
      desc: description,
      id,
    };
    onHandleAddItems(data);
    setTitle("");
    setDescripption("");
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
          onChange={(e) => setDescripption(e.target.value)}
        />
      </div>
      <button>Add</button>
    </form>
  );
}

function TaskList({ onAddData }) {
  return (
    <ul className="listContainer">
      {onAddData.map((data) => (
        <List list={data} key={data.id} />
      ))}
    </ul>
  );
}

function List({ list }) {
  const inputId = `cbx-${list.id}`;
  return (
    <li className="checkbox-wrapper-15">
      <input
        className="inp-cbx"
        id={inputId}
        type="checkbox"
        style={{ display: "none" }}
      />
      <label className="cbx" for={inputId}>
        <span>
          <svg style={{ width: "12px", height: "9px", viewbox: "0 0 12 9" }}>
            <polyline points="1 5 4 8 11 1"></polyline>
          </svg>
        </span>
      </label>
      <h3>{list.title}</h3>
      <p>{list.desc}</p>
    </li>
  );
}

export default App;
