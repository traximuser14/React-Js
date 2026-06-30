import { useState } from "react";

function Controlled() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEamil] = useState("");
  return (
    <>
      <div className="bg-red-500 p-20 text-white">
        <h1 className="font-bold text-3xl my-5">Controlled Component</h1>
        <input
          onChange={(event) => setName(event.target.value)}
          className="border p-4"
          type="text"
          name="name"
          value={name}
          placeholder="Enter First Name"
        />
        <br />
        <br />
        <input
          onChange={(e) => setPassword(e.target.value)}
          className="border p-4"
          type="password"
          value={password}
          placeholder="Enter Password"
        />
        <br />
        <br />
        <input
          onChange={(event) => setEamil(event.target.value)}
          className="border p-4"
          type="email"
          name="lname"
          value={email}
          placeholder="Enter email"
        />
        <br />
        <br />
        <button
          onClick={() => {
            setName("");
            setPassword("");
            setEamil("");
          }}
          className="bg-purple-400 text-2xl text-white p-4 rounded my-5"
        >
          Submit
        </button>
        <button
          onClick={() => {
            setName("");
            setPassword("");
            setEamil("");
          }}
          className="bg-orange-400 text-2xl text-white p-4 rounded my-5"
        >
          Clear
        </button>
        <h2>Name is : {name}</h2>
        <h2>Password is :{password}</h2>
        <h2>Email is : {email}</h2>
      </div>
    </>
  );
}

// Input fields ki values ko state ke sath controlled karne ko Controlled Component Bolte han

export default Controlled;
