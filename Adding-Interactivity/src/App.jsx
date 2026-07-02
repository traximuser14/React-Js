// Application ka main component
import CheckBoxes from "./CheckBoxes";
import Controlled from "./ControlledComponent";
import ArrayFilter from "./FilterMethod";
import Radio from "./RadioDropdown";
export default function App() {
  return (
    <>
      {/* Toolbar component render ho raha hai
          Is ko 2 functions props ki form me pass kiye ja rahe hain */}
      <Toolbar
        // Movie play karne wala function
        onPlayMovie={() => alert("Playing!")}
        // Image upload karne wala function
        onUploadImage={() => alert("Uploading!")}
      />
      {/* <Button2 />
      <Signup /> */}
      {/* <Counter /> */}

      <Controlled />
      <CheckBoxes />
      <Radio />
      {/* <Increase /> */}
      {/* <NestedObject /> */}
      {/* <ArrayInState /> */}
      <ArrayFilter />
    </>
  );
}

// Toolbar component
// Props receive kar raha hai
function Toolbar({ onPlayMovie, onUploadImage }) {
  return (
    <div className="flex gap-4 justify-center items-center min-h-screen bg-gray-100">
      {/* Pehla button */}
      {/* onPlayMovie function Button component ko pass ho raha hai */}
      <Button onClick={onPlayMovie}>
        {/* Ye text children prop ke through Button component me jayega */}
        Play Movie
      </Button>

      {/* Dosra button */}
      {/* onUploadImage function Button component ko pass ho raha hai */}
      <Button onClick={onUploadImage}>Upload Image</Button>
    </div>
  );
}

// Reusable Button component
function Button({ onClick, children }) {
  return (
    <button
      // Button click hone par onClick prop me aya hua function run hoga
      onClick={onClick}
      className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition duration-300"
    >
      {/* Jo content opening aur closing tags ke darmiyan likha gaya tha */}
      {/* Wo children prop me milta hai aur yahan render hota hai */}
      {children}
    </button>
  );
}

// Responding to Events

<button onClick={() => alert("Hello world")}></button>;

function Button2() {
  function handleClick() {
    alert("You Clicked me");
  }
  return (
    <>
      <button onClick={handleClick} className="bg-orange-400 text-white p-5">
        Click me
      </button>
    </>
  );
}

function Signup() {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        alert("Submitted");
      }}
    >
      <label className="text-black text-2xl">Enter Your Name....</label>
      <input
        className="border-2 p-3 rounded-2xl"
        type="text"
        placeholder="Click here...."
      ></input>
      <button className="bg-orange-400 text-white p-3 w-[200px]">Send</button>
    </form>
  );
}
