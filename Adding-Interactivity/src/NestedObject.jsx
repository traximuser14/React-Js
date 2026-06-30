import { useState } from "react";

function NestedObject() {
  let [info, setInfo] = useState({
    firstname: "Danish",
    lastname: "Hafeez",
    age: 33,
    height: 5.3,
  });

  function handleClick() {
    setInfo({
      ...info,
      firstname: "Rana",
      lastname: "Sanaullah",
      address: {
        ...info.address,
        city: "Karachi",
        Country: "Pakistan",
      },
    });
  }
  console.log(info);
  return (
    <>
      <div className="bg-blue-500 p-20 text-white text-2xl">
        <button
          onClick={handleClick}
          className="bg-purple-500 text-xl text-white p-4 my-3 rounded-full"
        >
          Update Information
        </button>
      </div>
    </>
  );
}

export default NestedObject;
