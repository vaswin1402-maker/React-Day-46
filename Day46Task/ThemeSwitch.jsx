import React, { useState } from "react";
import { Switch } from "@mui/material";

function ThemeSwitch() {

  const [darkMode, setDarkMode] = useState(false);

  function handleSwitch() {
    setDarkMode(!darkMode);
  }

  return (
    <div
      style={{
        height: "100vh",
        backgroundColor: darkMode ? "black" : "white",
        color: darkMode ? "white" : "black",
        padding: "20px",
      }}
    >

      <h1>
        {darkMode ? "Dark Mode" : "Light Mode"}
      </h1>

      <Switch
        checked={darkMode}
        onChange={handleSwitch}
      />

    </div>
  );
}

export default ThemeSwitch;