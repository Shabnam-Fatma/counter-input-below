import React from "react";
import { useState } from "react";

const Toggle = () => {
  let [toggle, setToggle] = useState(false);
  function handleClick() {
    setToggle(!toggle);
  }
  return (
    <div>
      <button onClick={handleClick}>{toggle ? "On" : "Off"}</button>
    </div>
  );
};

export default Toggle;
