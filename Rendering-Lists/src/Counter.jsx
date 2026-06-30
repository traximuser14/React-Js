// function Counter() {
//   const [count, setCounter] = useState(0);
//   const [remove, removeCounter] = useState(10);
//   const addValue = () => {
//     setCounter(count + 1);
//   };

import { useState } from "react";

//   const removeValue = () => {
//     removeCounter(remove - 1);
//   };

//   return (
//     <div>
//       <h1 className="font-bold text-3xl text-blue-400">
//         Counter Value {count}
//       </h1>

//       <h1 className="font-bold text-3xl text-blue-400">
//         Remove Value {remove}
//       </h1>

//       <button
//         onClick={addValue}
//         className="font-bold text-4xl bg-orange-500 text-white p-5"
//       >
//         Increment
//       </button>

//       <button
//         onClick={removeValue}
//         className="font-bold text-4xl bg-blue-500 text-white p-5"
//       >
//         Decrement
//       </button>
//     </div>
//   );
// }

// export default Counter;

function Counter() {
  let [count, setCounter] = useState(0);
  let [remove, removeCounter] = useState(10);
  let handleClick = () => {
    if (count >= 20) {
      return count;
    }
    setCounter(count + 1);
  };

  let Reverse = () => {
    if (remove <= 0) {
      return remove;
    }
    removeCounter(remove - 1);
  };

  return (
    <>
      <div>
        <h1>Counter Values are {count}</h1>
        <button
          onClick={handleClick}
          className="bg-red-500 text-2xl text-white p-5"
        >
          Increment
        </button>

        <h2>Remove Counter Values are {remove}</h2>
        <button
          onClick={Reverse}
          className="bg-orange-500 text-2xl text-white p-5"
        >
          Decrement
        </button>
      </div>
    </>
  );
}

export default Counter;
