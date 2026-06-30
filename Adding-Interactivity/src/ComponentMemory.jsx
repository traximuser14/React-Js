import { useState } from "react";

const images = [
  "https://picsum.photos/id/10/300",
  "https://picsum.photos/id/20/300",
  "https://picsum.photos/id/30/300",
];

export default function Counter() {
  const [count, UpdateCount] = useState(0);
  const [decount, DecrementCount] = useState(10);
  const [show, setShow] = useState(false);
  const [like, setLike] = useState(false);
  const [name, setName] = useState("");

  return (
    <>
      {/* Example 1: Counter */}
      <div className="p-5 text-center mx-auto bg-purple-500 text-white">
        <button
          onClick={() => UpdateCount(count + 1)}
          className="bg-red-500 my-5 text-white p-5 rounded-2xl"
        >
          Increment
        </button>

        <h1>Count value is : {count}</h1>

        <button
          onClick={() => DecrementCount(decount - 1)}
          className="bg-amber-600 my-5 text-white p-5 rounded-2xl"
        >
          Decrement
        </button>

        <h1>Decount value is : {decount}</h1>
      </div>

      {/* Example 2: Show / Hide */}
      <div className="p-5 text-center mx-auto bg-orange-700 text-white">
        <button
          onClick={() => setShow(!show)}
          className="bg-amber-400 text-black p-5"
        >
          Click to Show & Hide Text
        </button>

        {show && <p className="py-2">Hello Danish</p>}
      </div>

      {/* Example 3: Like Button */}
      <div className="p-5 text-center mx-auto bg-green-400 text-white">
        <button
          onClick={() => setLike(!like)}
          className="bg-blue-700 py-2 my-3 px-10 text-white"
        >
          {like ? "❤️ Liked" : "🤍 Unlike"}
        </button>
      </div>

      {/* Example 4: Input State */}
      <div className="p-5 text-center mx-auto bg-sky-950 text-white">
        <label className="text-white p-3 font-bold">Enter Name Please</label>

        <input
          type="text"
          placeholder="Enter your Name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border px-5 py-3 text-black"
        />

        <p className="font-bold py-3">{name}</p>
      </div>

      {/* Example 5: Gallery */}
      <Gallery />
      <Person />
      <Gall />
      <Clock />
    </>
  );
}

function Gallery() {
  const [index, setIndex] = useState(0);

  return (
    <div className="flex items-center justify-around bg-black py-10">
      <img src={images[index]} alt="Gallery" />

      <button
        onClick={() => setIndex((prevIndex) => (prevIndex + 1) % images.length)}
        className="bg-yellow-400 p-5 text-black font-bold"
      >
        Change Image
      </button>
    </div>
  );
}

// Example 7: Object State
// Problem
// User ka naam change karo.

function Person() {
  const [person, setPerson] = useState({
    name: "Danish",
    age: 33,
  });
  return (
    <>
      <div>
        <h1>{person.name}</h1>
        <h1>{person.age}</h1>

        <button
          onClick={() =>
            setPerson({
              ...person,
              name: "Sunny",
            })
          }
          className="bg-orange-600 text-white p-5"
        >
          Change Name
        </button>
      </div>
    </>
  );
}

// Interview Question
// State kya hai?

// State component ki memory hoti hai jo time ke sath change ho sakti hai aur change hone par UI ko re-render karwati hai.

// useState kya return karta hai?
// const [state, setState] = useState(initialValue);

// Ye 2 cheeze return karta hai:

// Current state value
// State update karne wala function
// State change hone par kya hota hai?
// State update hoti hai
// React component ko re-render karta hai
// UI update ho jati hai

function Gall() {
  return (
    <>
      <div className="flex gap-5 justify-center items-center">
        {" "}
        <Image />
        <Image />
        <Image />
        <Image />
        <Image />
      </div>
    </>
  );
}

function Image() {
  return (
    <div>
      <img
        src="https://react.dev/images/docs/scientists/ZF6s192.jpg"
        alt="'Floralis Genérica' by Eduardo Catalano: a gigantic metallic flower sculpture with reflective petals"
      />
    </div>
  );
}

function Clock({ time }) {
  return (
    <>
      <h1 className="bg-red-300">{time}</h1>
      <input />
    </>
  );
}
