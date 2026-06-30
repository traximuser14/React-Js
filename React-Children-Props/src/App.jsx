// function App() {
//   const [count, setCount] = useState(0);

//   return (
//     <>

//       <div className="flex gap-3 mx-auto w-[1200px] my-20">
//         <Card2
//           title="Web Development"
//           description="Learn HTML, CSS, JavaScript and React"
//           buttonText="Learn More"
//         />

//         <Card2
//           title="UI/UX Design"
//           description="Create beautiful user interfaces"
//           buttonText="Explore"
//         />

//         <Card2
//           title="SEO"
//           description="Improve website rankings"
//           buttonText="Read More"
//         />
//       </div>
//     </>
//   );
// }

export default App;

// Example no 1 simple

// function App() {
//   const isLoggedIn = false;
//   if (isLoggedIn) {
//     return <h1>Welcome User</h1>;
//   }
//   return <h1>Please Login</h1>;
// }

// Example no 2 simple

// function App() {
//   const age = 18;
//   if (age > 18) {
//     return <h1>You are Adult</h1>;
//   }
//   return <h1>You are Minor</h1>;
// }

// Example no 3 Ternary Operator Example

// function App() {
//   const isLoggedIn = false;

//   return <div>{isLoggedIn ? <h1>Welcome</h1> : <h1>Please Login</h1>}</div>;
// }

// Example no 4 Real Project Example

// function App() {
//   let inStock = false;
//   return (
//     <>
//       <h1>iphone 16</h1>
//       {inStock ? (
//         <button className="bg-blue-400 text-white p-3">Buy Now </button>
//       ) : (
//         <button className="bg-red-400 text-white p-3">out of Stock</button>
//       )}
//     </>
//   );
// }

//Method 3: Logical AND (&&)

// function App() {
//   const isAdmin = true;
//   return (
//     <div>
//       {isAdmin && (
//         <button className="bg-amber-400 p-3 text-white">Delete User</button>
//       )}
//     </div>
//   );
// }

//Method 4: Logical OR (||)

// function App() {
//   const username = "";
//   return <div>{username || "Guest User"}</div>;
// }

//Real World Example (Loading State)

// function App() {
//   const loading = false;
//   if (loading) {
//     return <h1>Loading Data....</h1>;
//   }
//   return <h1>Data Loaded</h1>;
// }

function App() {
  const role = "admin";

  if (role == "admin") {
    return <h1>Admin Dashboard</h1>;
  }
  if (role == "user") {
    return <h1>User Dashboard</h1>;
  }
}
