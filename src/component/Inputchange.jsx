import React from "react";
import { useState } from "react";

const Inputchange = () => {
  let [text, setText] = useState("");
  function changeInput(event) {
    setText(event.target.value); // What the user type
  }
  return (
    <div>
      <input type="text" placeholder= "Type" onChange={changeInput} value={text} />
      <p>{text}</p>
    </div>
  );
};

export default Inputchange;
