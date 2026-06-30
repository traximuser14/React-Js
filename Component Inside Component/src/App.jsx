import { useState } from "react";
import Header from "./Header";
import UserComponent, { MyName, Setting, UserKey } from "./UserComponent";

import Profile from "./Profile";
import ToDo from "./ToDo";
function App() {
  const [counter, setCounter] = useState(0);
  let x = 10;
  let y = 30;

  return (
    <div>
      <Header />
      <UserComponent />
      <Profile />
      <Setting />

      <h2>{UserKey}</h2>
      <h2>{MyName}</h2>
      <ToDo />
      <h1>Counter Val : {counter}</h1>
      <h3>Total is :{x + y}</h3>
      <button onClick={() => setCounter(counter + 1)}>Increase Counter</button>
      <br />
      <button onClick={() => alert("i am a pop up")}>Click me</button>
      <Profile />
    </div>
  );
}

export default App;

<script></script>;
