import { useState } from "react";

function CheckBoxes() {
  // Skills ko array ki form me store karne ke liye state
  const [skills, setSkills] = useState([]);

  // Jab bhi koi checkbox check/uncheck hoga ye function chalega
  const HandleSkills = (e) => {
    // Checkbox ki value aur checked status console me show karo
    console.log(e.target.value, e.target.checked);

    // Agar checkbox checked hai
    if (e.target.checked) {
      // Purani skills ko copy karo aur nayi skill add kar do
      setSkills((prev) => [...prev, e.target.value]);
    } else {
      // Agar checkbox uncheck ho gaya to us skill ko array se remove kar do
      setSkills((prev) => prev.filter((skill) => skill !== e.target.value));
    }
  };

  return (
    <>
      <div className="bg-amber-950 p-20 text-white text-3xl">
        <h1>Skills</h1>

        {/* PHP Checkbox */}
        <div className="flex gap-2.5 mt-4">
          {/* Label ko checkbox ke sath connect kiya gaya hai */}
          <label htmlFor="php" className="text-xl">
            PHP
          </label>

          <input
            id="php"
            type="checkbox"
            // Checkbox select/unselect hone par function call hoga
            onChange={HandleSkills}
            // Ye value state me save hogi
            value="PHP"
          />
        </div>

        {/* JavaScript Checkbox */}
        <div className="flex gap-2.5 mt-4">
          <label htmlFor="js" className="text-xl">
            JS
          </label>

          <input
            id="js"
            type="checkbox"
            onChange={HandleSkills}
            value="JAVASCRIPT"
          />
        </div>

        {/* Node Checkbox */}
        <div className="flex gap-2.5 mt-4">
          <label htmlFor="node" className="text-xl">
            NODE
          </label>

          <input
            id="node"
            type="checkbox"
            onChange={HandleSkills}
            value="NODE"
          />
        </div>

        {/* Java Checkbox */}
        <div className="flex gap-2.5 mt-4">
          <label htmlFor="java" className="text-xl">
            JAVA
          </label>

          <input
            id="java"
            type="checkbox"
            onChange={HandleSkills}
            value="JAVA"
          />
        </div>

        {/* Selected skills ko UI me display karo */}
        <h2 className="mt-5 text-xl">Selected Skills: {skills.join(", ")}</h2>
      </div>
    </>
  );
}

export default CheckBoxes;
