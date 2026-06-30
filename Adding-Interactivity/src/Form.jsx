import { useState } from "react";

function Form() {
  const [input, setInput] = useState("");
  return (
    <>
      <div className="flex items-center gap-2.5  bg-gray-500 p-24">
        <input
          onChange={(e) => setInput(e.target.value)}
          className="border border-white p-5 rounded"
          type="text"
          name="name"
          value={input}
          placeholder="Enter name..."
        ></input>
        <button
          onClick={() => setInput("")}
          className="bg-blue-500 text-white text-2xl p-4"
        >
          Clear
        </button>
      </div>
      <h2>Name:{input} </h2>
    </>
  );
}

export default Form;
