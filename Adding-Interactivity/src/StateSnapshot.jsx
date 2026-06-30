import { useState } from "react";
export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <>
      <div>
        <button
          onClick={() => {
            setCount((c) => c + 5);
            setCount((c) => c * 2);
          }}
          className="bg-red-400 text-white p-4"
        >
          Multiply
        </button>
        <h1>Count : {count}</h1>
        <User />
      </div>
    </>
  );
}

function User() {
  const [user, setUser] = useState({
    name: "Danish",
    age: 33,
  });
  console.log(user);

  return (
    <>
      <div>
        <button
          onClick={() =>
            setUser((user) => ({ ...user, age: 35, name: "Sunny" }))
          }
          className="bg-blue-400 text-white p-5"
        >
          Change Button
        </button>
      </div>
      <h2>Name : {user.name}</h2>
      <h2>Age : {user.age}</h2>
    </>
  );
}
