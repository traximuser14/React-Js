import Card from "../Components/Cards";
import Footer from "../Components/Footer";

function AboutUs() {
  const aboutCards = [
    {
      title: "Expert Team",
      description: "Our skilled developers build modern web applications.",
      img: "https://react.dev/images/docs/scientists/MK3eW3As.jpg",
    },
    {
      title: "Creative Design",
      description: "We create beautiful and user-friendly interfaces.",
      img: "https://react.dev/images/docs/scientists/QIrZWGIs.jpg",
    },
    {
      title: "24/7 Support",
      description: "Our support team is always available for clients.",
      img: "https://react.dev/images/docs/scientists/MK3eW3As.jpg",
    },
  ];

  return (
    <div>
      {/* About Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
                  alt="About Us"
                  className="w-full h-[500px] object-cover"
                />
              </div>

              <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl">
                <h3 className="text-4xl font-bold text-indigo-600">10+</h3>
                <p className="text-gray-600 font-medium">Years of Experience</p>
              </div>
            </div>

            {/* Content */}
            <div>
              <span className="inline-block px-4 py-2 rounded-full bg-indigo-100 text-indigo-600 font-semibold text-sm">
                ABOUT US
              </span>

              <h2 className="mt-6 text-4xl md:text-5xl font-bold text-slate-900">
                We Create Digital Solutions That Drive Success
              </h2>

              <p className="mt-6 text-lg text-gray-600">
                We are a passionate team of developers, designers, and
                strategists dedicated to building innovative digital products.
              </p>

              <p className="mt-4 text-lg text-gray-600">
                From startups to established enterprises, we deliver tailored
                solutions that enhance brand value and accelerate business
                growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cards Section */}
      <section className="max-w-7xl mx-auto py-20 px-6">
        <h2 className="text-4xl font-bold text-center mb-12">Why Choose Us</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {aboutCards.map((card, index) => (
            <Card
              key={index}
              title={card.title}
              description={card.description}
              img={card.img}
            />
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default AboutUs;
