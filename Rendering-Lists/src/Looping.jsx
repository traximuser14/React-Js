function Info() {
  const userData = [
    {
      name: "Danish Hafeez",
      age: 33,
      height: 5.3,
      City: "Lahore",
    },
    {
      name: "Waqar Hafeez",
      age: 42,
      height: 5.1,
      City: "Gujranwala",
    },
    {
      name: "Babar Hafeez",
      age: 39,
      height: 5.6,
      City: "Multan",
    },
  ];

  return (
    <>
      <ul>
        {userData.map((data, index) => {
          return (
            <li key={index}>
              Name : {data.name} Age : {data.age} Height : {data.height} City :{" "}
              {data.City}
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default Info;
