import { useState } from "react";

function Increase() {
  //Level 1 — Variable vs State

  const [count, setCount] = useState(0);
  const [name, setname] = useState("Ali");
  const updateName = () => {
    setname("Ahmed");
  };
  const updateVal = () => {
    setCount(count + 1);
    console.log(count);
  };
  console.log(count);

  const [person, setPerson] = useState({
    firstname: "Waqar",
    lastname: "Zaka",
    age: 32,
  });
  function handleClick() {
    setPerson({
      ...person,
      firstname: "Ahmed",
      lastname: "Raza",
      age: 44,
      address: {
        ...person.address,
        city: "Karachi",
        country: "Pakistan",
      },
    });
  }
  console.log(person);

  return (
    <>
      <div className="bg-amber-300 p-20">
        <h1 className="font-bold text-2xl ">Count: {count}</h1>
        <button
          onClick={updateVal}
          className="bg-orange-300 text-white text-2xl p-4"
        >
          {" "}
          Click me
        </button>
        {/* Button 1 */}

        <h3 className="font-bold text-2xl ">Name is : {name}</h3>
        <button
          onClick={updateName}
          className="bg-orange-300 text-white text-2xl p-4"
        >
          {" "}
          Change Name
        </button>

        <button
          onClick={handleClick}
          className="bg-orange-600 text-white text-2xl p-4"
        >
          Change Info
        </button>

        {/* Button 2 */}
        <br />
      </div>
    </>
  );
}

export default Increase;
