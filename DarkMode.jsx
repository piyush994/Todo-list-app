import React from "react";

function DarkMode({ darkMode, toggleMode }) {
  return (
    <button onClick={toggleMode}>
      {darkMode ? "Light Mode" : "Dark Mode"}
    </button>
  );
}

export default DarkMode;