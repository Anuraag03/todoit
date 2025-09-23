import React, { useState } from "react";

const InputBar = ({ addTask }) => {
  const [input, setInput] = useState("");

  const handleClick = () => {
    addTask(input);
    setInput(""); // Clear input after adding
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleClick(); // Add task on Enter key
  };

  return (
    <div className="w-1/2 flex flex-row mx-auto rounded border border-black">
      <input
        type="text"
        placeholder="Enter Task"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyPress={handleKeyPress}
        className="flex-grow border-r border-black bg-gray-100 p-4 rounded-l focus:outline-none"
      />
      <button
        onClick={handleClick}
        className="bg-blue-600 cursor-pointer text-white px-4 py-2 rounded-r hover:bg-blue-400"
      >
        Create Task
      </button>
    </div>
  );
};

export default InputBar;
