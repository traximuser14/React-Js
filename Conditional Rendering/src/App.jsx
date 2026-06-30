import "./App.css";

// =========================
// Example 1
// =========================

function ItemBasic({ name, isPacked }) {
  return <li className="item">{name}</li>;
}

function PackingList() {
  return (
    <section>
      <h1>Sally Ride's Packing List</h1>
      <ul>
        <ItemBasic isPacked={true} name="Space suit" />
        <ItemBasic isPacked={true} name="Helmet with a golden leaf" />
        <ItemBasic isPacked={false} name="Photo of Tam" />
      </ul>
    </section>
  );
}

// =========================
// Example 2 - Returning null
// =========================

function ItemNull({ isPacked, name }) {
  if (isPacked) {
    return null;
  }

  return <li>{name}</li>;
}

function IsPacked() {
  return (
    <div>
      <h1>This is a Null Rendering Component</h1>

      <ul>
        <ItemNull isPacked={false} name="List 1" />
        <ItemNull isPacked={false} name="List 2" />
        <ItemNull isPacked={false} name="List 3" />
        <ItemNull isPacked={false} name="List 4" />
      </ul>
    </div>
  );
}

// =========================
// Example 3 - Ternary Operator
// =========================

function ItemTernary({ getPacked, name }) {
  return <li>{getPacked ? name + " ✅" : name}</li>;
}

// =========================
// Example 4 - Logical AND
// =========================

function ItemAnd({ getPacked, name }) {
  return (
    <li>
      {name} {getPacked && "✅"}
    </li>
  );
}

function GetData() {
  return (
    <div>
      <h1>Conditional Rendering Examples</h1>

      <h2>Packing List</h2>
      <PackingList />

      <hr />

      <h2>Return Null Example</h2>
      <IsPacked />

      <hr />

      <h2>Ternary Operator Example</h2>
      <ul>
        <ItemTernary getPacked={true} name="List 1" />
        <ItemTernary getPacked={false} name="List 2" />
        <ItemTernary getPacked={true} name="List 3" />
      </ul>

      <hr />

      <h2>Logical AND Example</h2>
      <ul>
        <ItemAnd getPacked={true} name="List 1" />
        <ItemAnd getPacked={false} name="List 2" />
        <ItemAnd getPacked={true} name="List 3" />
        <ItemAnd getPacked={true} name="List 4" />
        <ItemAnd getPacked={true} name="List 5" />
      </ul>
    </div>
  );
}

export default GetData;
