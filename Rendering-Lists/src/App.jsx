import Counter from "./Counter";
import Info from "./Looping";
// function ListExamples() {
//   // Example 1: Simple String Array
//   const fruits = ["Apple", "Mango", "Banana", "Orange"];

//   // Example 2: Number Array
//   const numbers = [10, 20, 30, 40, 50];

//   // Example 3: Object Array
//   const users = [
//     { id: 1, name: "Ali", age: 22 },
//     { id: 2, name: "Ahmed", age: 25 },
//     { id: 3, name: "Usman", age: 28 },
//   ];

//   // Example 4: Filtered List
//   const developers = [
//     { id: 1, name: "Danish", role: "Developer" },
//     { id: 2, name: "Hamza", role: "Designer" },
//     { id: 3, name: "Bilal", role: "Developer" },
//   ];

//   const onlyDevelopers = developers.filter(
//     (person) => person.role === "Developer",
//   );

//   // Example 5: Conditional Rendering
//   const products = [
//     { id: 1, name: "Laptop", inStock: true },
//     { id: 2, name: "Mouse", inStock: false },
//     { id: 3, name: "Keyboard", inStock: true },
//   ];

//   return (
//     <div>
//       <h1>React List Rendering Examples</h1>

//       {/* Example 1 */}
//       <h2>1. Fruits List</h2>
//       <ul>
//         {fruits.map((fruit, index) => (
//           <li key={index}>{fruit}</li>
//         ))}
//       </ul>

//       {/* Example 2 */}
//       <h2>2. Numbers List</h2>
//       <ul>
//         {numbers.map((number, index) => (
//           <li key={index}>{number}</li>
//         ))}
//       </ul>

//       {/* Example 3 */}
//       <h2>3. Users List</h2>
//       <ul>
//         {users.map((user) => (
//           <li key={user.id}>
//             Name: {user.name} | Age: {user.age}
//           </li>
//         ))}
//       </ul>

//       {/* Example 4 */}
//       <h2>4. Developers Only</h2>
//       <ul>
//         {onlyDevelopers.map((developer) => (
//           <li key={developer.id}>
//             {developer.name} - {developer.role}
//           </li>
//         ))}
//       </ul>

//       {/* Example 5 */}
//       <h2>5. Product Stock Status</h2>
//       <ul>
//         {products.map((product) => (
//           <li key={product.id}>
//             {product.name} -
//             {product.inStock ? " ✅ In Stock" : " ❌ Out of Stock"}
//           </li>
//         ))}
//       </ul>
//       <Info />
//     </div>
//   );
// }

function App() {
  return (
    <>
      <div>
        {/* <ListExamples /> */}
        <Info />
        <Counter />
      </div>
    </>
  );
}

export default App;
