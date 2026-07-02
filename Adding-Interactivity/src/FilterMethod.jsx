import { useState } from "react";

function FilterArray() {
  const [numbers, setNumbers] = useState([
    10, 20, 30, 40, 50, 60, 70, 80, 90, 100,
  ]);
  // define state

  function filterNumbers() {
    setNumbers(
      numbers.filter((item) => {
        return item >= 70;
      }),
    );
  }
  //Task 1 find numbers that are greater than or equal to 70 with filter

  //define another state for another filter

  //Task 2
  //Remove all numbers less than 300.

  //define state for task 2
  const [nums, removeNums] = useState([100, 200, 300, 400, 500]);

  function RemoveNumbers() {
    removeNums(
      nums.filter((item) => {
        return item > 200;
      }),
    );
  }

  // Task 3
  //Show only even numbers

  const [evenNumbers, setEvenNumbers] = useState([
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
  ]);
  //define state for task 3

  function EvenNumbers() {
    setEvenNumbers(
      evenNumbers.filter((item) => {
        return item % 2 == 0;
      }),
    );
  }

  //Task 4
  //Show only odd Numbers

  const [oddNumbers, setoddNumbers] = useState([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  // define state for task 4

  function OddNumbers() {
    setoddNumbers(
      oddNumbers.filter((item) => {
        return item % 2 !== 0;
      }),
    );
  }
  //Task 5
  //Remove one specific number.

  const [SpecificNumber, SetspecificNumber] = useState([10, 20, 30, 40]);

  function RemoveOneNumber() {
    SetspecificNumber(
      SpecificNumber.filter((item) => {
        return item !== 20;
      }),
    );
  }

  //Task 6
  //Keep numbers between 100 and 500.
  const [keepNumbers, setKeepNumbers] = useState([
    100, 200, 300, 400, 500, 600, 700, 800, 900, 1000,
  ]);

  function KeepNumbersInBetween() {
    setKeepNumbers(
      keepNumbers.filter((item) => {
        return item >= 100 && item <= 500;
      }),
    );
  }

  //Task 6
  //Remove one fruit.

  const [Fruits, setFruits] = useState(["Apple", "Mango", "Grapes"]);

  function RemoveFruit() {
    setFruits(
      Fruits.filter((item) => {
        return item !== "Mango";
      }),
    );
  }

  //Task 7
  //Show fruits starting with "A".

  const [Afruits, setAFruits] = useState([
    "Apple",
    "Apricot",
    "Avocado",
    "Banana",
    "Carrot",
    "Watermelon",
    "Cherry",
  ]);

  function AFruitName() {
    setAFruits(
      Afruits.filter((item) => {
        return item.startsWith("A");
      }),
    );
  }

  //Task 8
  //Delete user with id = 2
  const [user, setUser] = useState([
    { id: 1, name: "Ali", age: 33, active: true },
    { id: 2, name: "Ahmed", age: 45, active: true },
    { id: 3, name: "Sara", age: 21, active: false },
  ]);

  function DeleteUser() {
    setUser(
      user.filter((item) => {
        return item.id !== 3 || item.age >= 33 || item.active;
      }),
    );
  }
  //Aur filter() mein hamesha yaad rakho:
  //true → object rahega ✅
  //false → object remove ho jayega ❌

  console.log(Fruits);

  console.log(numbers);
  console.log(nums);
  console.log(evenNumbers);
  console.log(oddNumbers);
  console.log(SpecificNumber);
  console.log(keepNumbers);
  console.log(Fruits);
  console.log(Afruits);
  console.log(user);

  return (
    <>
      <div className="bg-orange-700 text-2xl p-20 text-white">
        <h1>Numbers are :</h1>
        {numbers.map((item, index) => {
          return (
            <ul key={index}>
              <li>{item}</li>
            </ul>
          );
        })}
        {/* For task no 1 */}
        <button
          onClick={filterNumbers}
          className="bg-black text-white p-3 text-2xl my-2 rounded-2xl"
        >
          Get Random Numbers
        </button>

        {/* For task no 2 */}
        <button
          onClick={RemoveNumbers}
          className="bg-blue-500 ml-4 text-white p-3 text-2xl my-2 rounded-2xl"
        >
          Only Show Numbers greater than 300
        </button>

        {/* For task no 3 */}
        <button
          onClick={EvenNumbers}
          className="bg-green-500 ml-4 text-white p-3 text-2xl my-2 rounded-2xl"
        >
          Show Even Numbers
        </button>

        {/* For task no 4 */}
        <button
          onClick={OddNumbers}
          className="bg-pink-400 ml-4 text-white p-3 text-2xl my-2 rounded-2xl"
        >
          Show Odd Numbers
        </button>

        {/* For task no 5 */}
        <button
          onClick={RemoveOneNumber}
          className="bg-orange-600 ml-4 text-white p-3 text-2xl my-2 rounded-2xl"
        >
          Remove Specific Number
        </button>

        {/* For task no 6 */}
        <button
          onClick={KeepNumbersInBetween}
          className="bg-amber-600 ml-4 text-white p-3 text-2xl my-2 rounded-2xl"
        >
          Numbers Between 100 & 500
        </button>

        {/* For task no 7 */}
        <button
          onClick={RemoveFruit}
          className="bg-amber-200 ml-4 text-black p-3 text-2xl my-2 rounded-2xl"
        >
          Remove one fruit
        </button>

        {/* For task no 8 */}
        <button
          onClick={AFruitName}
          className="bg-indigo-200 ml-4 text-black p-3 text-2xl my-2 rounded-2xl"
        >
          Select Fruits Start with A only
        </button>

        {/* For task no 9 */}
        <button
          onClick={DeleteUser}
          className="bg-indigo-200 ml-4 text-black p-3 text-2xl my-2 rounded-2xl"
        >
          Delete User
        </button>
      </div>
    </>
  );
}

export default FilterArray;
