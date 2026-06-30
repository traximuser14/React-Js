import Avatar from "./Avatar";

function Profile() {
  return (
    <>
      <Avatar
        person={{
          name: "Akmal Khan Jami",
          age: 33,
          city: "Lahore",
          image:
            "https://react.dev/images/docs/scientists/1bX5QH6.jpg",
        }}
        size={200}
      />

      <Avatar
        person={{
          name: "Ali Raza",
          age: 28,
          city: "Karachi",
          image:
            "https://react.dev/images/docs/scientists/yXOvdOSs.jpg",
        }}
        size={200}
      />
    </>
  );
}

export default Profile;