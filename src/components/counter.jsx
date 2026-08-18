import { useState } from "react";
import "./counter.css";

function Counter() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);
  }

  function decrement() {
    setCount(count - 1);
  }

  function increaseByFive() {
    setCount(count + 5);
  }
    return (
  <div className="counter-container">
    <h1>React Counter</h1>

    <div className="counter-value">{count}</div>

    <button className="counter-button" onClick={increment}>
      Increment
    </button>

    <button className="counter-button" onClick={decrement}>
      Decrement
    </button>

    <button className="counter-button" onClick={increaseByFive}>
      Increase by 5
    </button>
  </div>
  );
}

export default Counter;