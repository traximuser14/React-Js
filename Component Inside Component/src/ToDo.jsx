function ToDo() {
  function callFun() {
    alert("Function Called");
  }

  function Fruit() {
    return "Apple";
  }

  function Sum(a, b) {
    return a + b;
  }

  let name = "Dan";
  let name2 = undefined;

  let name3 = "Babar";
  let UserObj = {
    name: "Ahmed Raza",
    email: "Ahmed@test.com",
    age: 45,
  };
  let image =
    "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=1143&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

  let Numbers = [1, 2, 3, 4, 5];

  return (
    <div>
      <h1>Anil Sidhu Tools</h1>

      <ul>
        <li>Invent new traffic Lights</li>
        <li>Rehearse a movie scene</li>
        <li>Improve the spectrum technology</li>
      </ul>
      <button onClick={callFun}>Click me</button>
      <h1>{Fruit()}</h1>
      <h2>{Sum(10, 30)}</h2>
      <h2>{name ? name : "User not found"}</h2>
      <h2>{name2 ? name2 : "name2 not found"}</h2>
      <h2>{name3 ? name3 : "Name 3 is not found"}</h2>
      <h2>{UserObj.name}</h2>
      <h2>{UserObj.email}</h2>
      <h2>{UserObj.age}</h2>
      <h2>{Numbers[1]}</h2>
      <img src={image}></img>
    </div>
  );
}

export default ToDo;
