import React, { useState } from "react";
import InputBar from "./components/InputBar";
import TaskBar from "./components/TaskBar";

const App = () => {
  const [tasks, setTasks] = useState([]);

  // Add new task
  const addTask = (taskText) => {
    if (taskText.trim() === "") return;
    const newTask = { text: taskText, completed: false };
    setTasks([...tasks, newTask]);
  };

  // Delete task by index
  const deleteTask = (indexToDelete) => {
    setTasks(tasks.filter((_, index) => index !== indexToDelete));
  };

  // Toggle task completion
  const toggleComplete = (indexToToggle) => {
    const updatedTasks = tasks.map((task, index) =>
      index === indexToToggle ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  return (
    <div className="flex flex-col items-center mt-10 space-y-4">
      <InputBar addTask={addTask} />
      {tasks.map((task, index) => (
        <TaskBar
          key={index}
          task={task}
          deleteTask={() => deleteTask(index)}
          toggleComplete={() => toggleComplete(index)}
        />
      ))}
    </div>
  );
};

export default App;
