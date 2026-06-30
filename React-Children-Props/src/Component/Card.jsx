// function Card({ children }) {
//   return <div className="">{children}</div>;
// }

// export default Card;

function Card2({ title, description, buttonText }) {
  return (
    <div className="border p-5 rounded-2xl ">
      <h1 className="text-2xl font-bold">Title is : {title}</h1>
      <p className="my-3 text-xl font-medium">Description is : {description}</p>
      <button className="bg-blue-500 text-white px-4 py-2 rounded">
        {buttonText}
      </button>
    </div>
  );
}

export default Card2;
