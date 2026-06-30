function Header() {
  return (
    <div>
      <h1>This is Header</h1>
      <h2>My First Component {sum()}</h2>
      <Fruit />
      <Colours />
    </div>
  );
}

function Fruit() {
  return (
    <div>
      <h2>This is second component</h2>
    </div>
  );
}

function Colours() {
  return <h2>This is Third Component</h2>;
}

function sum() {
  return 10 + 10;
}

export default Header;
