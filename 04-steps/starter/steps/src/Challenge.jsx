import { useState } from "react";

export default function Challenge() {
  const [step, setStep] = useState(1);
  const [count, setCount] = useState(0);

  const date = new Date("june 21 2027");
  date.setDate(date.getDate() + count);

  function handleNextStep() {
    setStep((s) => s + 1);
  }
  function handleNextCount() {
    setCount((c) => c + step);
  }

  function handlePreviousStep() {
    setStep((s) => s - 1);
  }

  function handlePreviousCount() {
    setCount((c) => c - step);
  }

  return (
    <div className="challenge">
      <div>
        <button onClick={handlePreviousStep}>-</button>
        <p>Step: {step}</p>
        <button onClick={handleNextStep}>+</button>
      </div>
      <div>
        <button onClick={handlePreviousCount}>-</button>
        <p>Count: {count}</p>
        <button onClick={handleNextCount}>+</button>
      </div>
      <p>
        <span>
          {count === 0
            ? "Today is"
            : count > 0
              ? `${count} days from today is `
              : `${Math.abs(count)} days ago was `}
        </span>
        <span>{date.toDateString()}</span>
      </p>
    </div>
  );
}
