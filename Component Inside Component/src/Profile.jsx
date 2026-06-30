function Profile() {
  return (
    <div>
      <img
        src="https://react.dev/images/docs/scientists/MK3eW3As.jpg"
        alt="Katherine Johnson"
      ></img>
    </div>
  );
}

function Gallery() {
  return (
    <div>
      <Profile />
      <Profile />

      <Profile />
    </div>
  );
}

export default Gallery;
