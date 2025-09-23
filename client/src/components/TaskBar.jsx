import React from "react";

const TaskBar = ({ task, deleteTask, toggleComplete }) => {
  return (
    <div className="w-1/2 flex flex-row items-center justify-between bg-gray-100 border border-black p-4 mx-auto rounded mt-2">
      <div className="flex items-center flex-grow">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={toggleComplete}
          className="mr-4"
        />
        <p
          className={`flex-grow ${task.completed ? "line-through text-gray-400" : ""}`}
        >
          {task.text}
        </p>
      </div>
      <button
        onClick={deleteTask}
        className="bg-red-500 text-white px-4 py-2 rounded cursor-pointer hover:bg-red-600"
      >
        Delete
      </button>
    </div>
  );
};

export default TaskBar;
