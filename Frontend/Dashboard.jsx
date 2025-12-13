// Dashboard.jsx (Styled Version)
import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const email = localStorage.getItem("email");
    if (!email) {
      navigate("/");
      return;
    }
    loadData(email);
  }, []);

  const loadData = async (email) => {
    try {
      const resProfile = await fetch(`http://localhost:5000/profile?email=${email}`);
      if (!resProfile.ok) return;
      const user = await resProfile.json();

      const resTasks = await fetch(`http://localhost:5000/tasks?email=${email}`);
      const taskList = await resTasks.json();

      setProfile(user);
      setTasks(Array.isArray(taskList) ? taskList : []);
    } catch (err) {
      console.error(err);
      setTasks([]);
    }
  };

  const addTask = async () => {
    const email = localStorage.getItem("email");
    if (!email || !title) return;

    await fetch(`http://localhost:5000/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, title }),
    });
    setTitle("");
    loadData(email);
  };

  const deleteTask = async (id) => {
    await fetch(`http://localhost:5000/tasks/${id}`, { method: "DELETE" });
    const email = localStorage.getItem("email");
    loadData(email);
  };

  const logout = () => {
    localStorage.removeItem("email");
    navigate("/");
  };

  const filtered = Array.isArray(tasks)
    ? tasks.filter((t) => t.title.toLowerCase().includes(search.toLowerCase()))
    : [];

  return (
    <Wrapper>
      <Header>
        <h2>Welcome, {profile?.email}</h2>
        <button className="logout" onClick={logout}>Logout</button>
      </Header>

      <TaskSection>
        <div className="add-task">
          <input
            placeholder="New task"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <button onClick={addTask}>Add</button>
        </div>

        <div className="search">
          <input
            placeholder="Search tasks"
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <ul className="task-list">
          {filtered.map((task) => (
            <li key={task._id}>
              {task.title}
              <button className="delete" onClick={() => deleteTask(task._id)}>X</button>
            </li>
          ))}
        </ul>
      </TaskSection>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  max-width: 600px;
  margin: 50px auto;
  padding: 20px;
  background: rgba(17, 24, 39, 1);
  color: #f3f4f6;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.3);

  h2 {
    margin-bottom: 10px;
  }

  .logout {
    float: right;
    background: #a78bfa;
    color: #111827;
    border: none;
    padding: 6px 12px;
    border-radius: 6px;
    cursor: pointer;
  }
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const TaskSection = styled.div`
  margin-top: 30px;

  .add-task, .search {
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
  }

  input {
    flex: 1;
    padding: 10px;
    border-radius: 6px;
    border: 1px solid #374151;
    background: rgba(31, 41, 55, 0.8);
    color: #f3f4f6;
  }

  button {
    background: #a78bfa;
    color: #111827;
    border: none;
    padding: 10px 16px;
    border-radius: 6px;
    cursor: pointer;
  }

  .task-list {
    list-style: none;
    padding: 0;

    li {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 10px;
      border-bottom: 1px solid #374151;
      border-radius: 6px;
      margin-bottom: 8px;
      background: rgba(31, 41, 55, 0.5);
    }

    .delete {
      background: #f87171;
      color: #111827;
      border: none;
      padding: 4px 8px;
      border-radius: 6px;
      cursor: pointer;
    }
  }
`;