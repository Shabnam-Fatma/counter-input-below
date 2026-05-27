import React from "react";
import { useState } from "react";

const Counter = () => {
  let [count, setCount] = useState(0);
  return (
    <div>
      <p>{count}</p>
      <button onClick={() => {setCount(count-1)}}>Decrease</button>
      <button onClick={() => {setCount(count+1)}}>Increase</button>
    </div>
  );
};

export default Counter;
