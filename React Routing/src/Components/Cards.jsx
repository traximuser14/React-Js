function Card({ title, description, img }) {
  return (
    <div className=" w-[33.3%] bg-orange-400  p-10 rounded-2xl">
      <div>
        <h1 className="text-2xl  font-bold text-white">Title : {title}</h1>
        <h1 className="text-1xl py-5 font-bold text-white">
          Description : {description}
        </h1>
        <img src={img} />
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="w-[1200px] mx-auto py-20 ">
      <div className="flex gap-7 ">
        <Card
          title="Danish Card"
          description="Traxim Frontend Developer"
          img="https://react.dev/images/docs/scientists/QIrZWGIs.jpg"
          alt="Alan L. Hart"
        />
        <Card
          title="Azeem Card"
          description="Traxim Backend Developer"
          img="https://react.dev/images/docs/scientists/MK3eW3As.jpg"
          alt="Katherine Johnson"
        />
        <Card
          title="Bakar Card"
          description="Traxim Senior Devops Developer"
          img="https://react.dev/images/docs/scientists/QIrZWGIs.jpg"
          alt="Alan L. Hart"
        />
      </div>
    </div>
  );
}

export default App;
