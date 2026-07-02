import { useState } from "react";

function ArrayInState() {
  const [fruits, setFruits] = useState(["Apple", "Banana", "Mango", "Cherry"]);

  const [numbers, setNumbers] = useState([
    10, 20, 30, 40, 50, 60, 70, 80, 90, 100,
  ]);

  function handleAddFruits() {
    setFruits(["Orange", ...fruits, "Grapes", "Watermelon"]);
  }

  function handleRemoveFirstFruit() {
    setFruits(fruits.slice(1));
  }

  function handleFilterNumbers() {
    const filteredNumbers = numbers.filter((number) => number >= 60);
    setNumbers(filteredNumbers);
  }

  console.log("Fruits:", fruits);
  console.log("Numbers:", numbers);

  return (
    <>
      <div className="bg-lime-800 p-20 text-2xl text-white">
        <h2>Fruits</h2>

        {fruits.map((fruit, index) => (
          <ul key={index}>
            <li>{fruit}</li>
          </ul>
        ))}

        <h2 className="mt-6">Numbers</h2>

        {numbers.map((number, index) => (
          <ul key={index}>
            <li>{number}</li>
          </ul>
        ))}

        <div className="flex gap-2 my-3">
          <button
            onClick={handleAddFruits}
            className="bg-emerald-600 text-xl p-3"
          >
            Add Fruits
          </button>

          <button
            onClick={handleRemoveFirstFruit}
            className="bg-emerald-600 text-xl p-3"
          >
            Remove First Fruit
          </button>

          <button
            onClick={handleFilterNumbers}
            className="bg-gray-700 text-2xl text-white p-3"
          >
            Filter Numbers
          </button>
        </div>
      </div>
    </>
  );
}

export default ArrayInState;
