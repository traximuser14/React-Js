// Step 2: Read props inside the child component
// You can read these props by listing their names person, size separated by the commas inside ({ and }) directly after function Avatar. This lets you use them inside the Avatar code, like you would with a variable.

function Avatar({ person, size }) {
  return (
    <div>
      <img src={person.image} alt={person.name} width={size} height={size} />

      <h2>{person.name}</h2>

      <p>Age: {person.age}</p>

      <p>City: {person.city}</p>
    </div>
  );
}

export default Avatar;
