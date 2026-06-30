import { useState } from "react";

function Radio() {
  const [gender, setGender] = useState("male");
  const [city, setCity] = useState("Karachi");

  return (
    <>
      <div className="bg-emerald-500 p-20 text-white">
        <h1 className="text-2xl font-bold">Handle Radio & Dropdown</h1>
        <h2 className="font-semiboldbold mt-4 text-xl">Select Gender</h2>
        <div className="flex gap-3 my-4">
          <input
            onChange={(e) => setGender(e.target.value)}
            type="radio"
            name="gender"
            id="male"
            value={"male"}
            checked={gender == "male"}
          />
          <label htmlFor="male"> Male</label>
          <input
            onChange={(e) => setGender(e.target.value)}
            type="radio"
            name="gender"
            id="female"
            value={"female"}
            checked={gender == "female"}
          />
          <label htmlFor="female">Female</label>
        </div>

        <p>Value Selected is : {gender}</p>

        <div className="my-5">
          <h1 className="font-semibold text-2xl my-4">Select City </h1>
          <select
            onChange={(e) => setCity(e.target.value)}
            defaultValue={"Karachi"}
            className="border"
          >
            <option>Lahore</option>
            <option>Islamabad</option>
            <option>Karachi</option>
          </select>
          <h2 className="my-5">Selected City is : {city}</h2>
        </div>
      </div>
    </>
  );
}

export default Radio;
