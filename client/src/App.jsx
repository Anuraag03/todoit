import React, { useState, useEffect } from "react";
import InputBar from "./components/InputBar";
import TaskBar from "./components/TaskBar";
import axios from "axios";

const App = () => {
  const [tasks, setTasks] = useState([]);

  // Fetch tasks from backend
  useEffect(() => {
    axios.get("http://localhost:5000/tasks").then((res) => setTasks(res.data));
  }, []);

  const addTask = (text) => {
    if (!text.trim()) return;
    axios.post("http://localhost:5000/tasks", { text }).then((res) => {
      setTasks([...tasks, res.data]);
    });
  };

  const deleteTask = (id) => {
    axios.delete(`http://localhost:5000/tasks/${id}`).then(() => {
      setTasks(tasks.filter((task) => task.id !== id));
    });
  };

  const toggleComplete = (id, completed) => {
    axios.put(`http://localhost:5000/tasks/${id}`, { completed }).then((res) => {
      setTasks(tasks.map((task) => (task.id === id ? res.data : task)));
    });
  };

  return (
    <div className="flex flex-col items-center mt-10 space-y-4">
      <InputBar addTask={addTask} />
      {tasks.map((task) => (
        <TaskBar
          key={task.id}
          task={task}
          deleteTask={() => deleteTask(task.id)}
          toggleComplete={() => toggleComplete(task.id, !task.completed)}
        />
      ))}
    </div>
  );
};

export default App;
