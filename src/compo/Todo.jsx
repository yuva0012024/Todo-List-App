import React, { useEffect, useState } from "react";
import bg from "../assets/mafia.webp";
import axios from "axios";

const Todo = () => {
  const [todo, setTodo] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const fetchTodo = async () => {
    let res = await axios.get("http://localhost:3333/todos");
    setTodo(res.data);
  };

  useEffect(() => {
    fetchTodo();
  }, []);

  const handleSumbit = async (e) => {
    e.preventDefault();
    const data = {
      title,
      description,
    };
    let res = await axios.post("http://localhost:3333/todos", data);
    fetchTodo();
    setTitle("");
    setDescription("");
  };

  const handleDelete = async (id) => {
    let res = await axios.delete(`http://localhost:3333/todos/${id}`);
    fetchTodo();
  };
  const handleUpdate = async (item) => {
    let res = await axios.put(`http://localhost:3333/todos/${item._id}`, {
      completed: !item.completed,
    });
    fetchTodo();
  };

  return (
    <>
      <div
        className="app-bg"
        style={{
          backgroundImage: `url(${bg})`,
        }}
      >
        <section>
          <div className="left">
            <form onSubmit={handleSumbit}>
              <h1>Enter Tasks</h1>

              <div className="field ">
                <label>Task Title</label>
                <br />
                <input
                  type="text"
                  value={title}
                  placeholder="Enter task title"
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="field">
                <label>Description</label>
                <br />
                <input
                  type="text"
                  value={description}
                  placeholder="Enter task description"
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
              <br />

              <button >
                <span class="button_top"> Button </span>
              </button>
            </form>
          </div>
          <div className="right">
            <h1>Tasks</h1>
            {todo.map((item, index) => (
              <div
                className={`task ${item.completed ? "completed" : ""}`}
                key={index}
              >
                {item.completed ? (
                  <>
                    <h2>
                      <strike>{item.title}</strike>
                    </h2>
                    <h5>
                      <strike>{item.description}</strike>
                    </h5>
                    <button onClick={() => handleUpdate(item)}>Undo</button>
                    <button onClick={() => handleDelete(item._id)}>
                      Delete
                    </button>
                  </>
                ) : (
                  <>
                    <h2>{item.title}</h2>
                    <h5>{item.description}</h5>
                    <button onClick={() => handleUpdate(item)}>Finish</button>
                    <button onClick={() => handleDelete(item._id)}>
                      Delete
                    </button>
                  </>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};

export default Todo;