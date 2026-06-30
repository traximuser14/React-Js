import Footer from "../Components/Footer";
function Portfolio() {
  const projects = [
    {
      title: "E-Commerce Platform",
      category: "Web Development",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
    },
    {
      title: "Finance Dashboard",
      category: "UI/UX Design",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    },
    {
      title: "Restaurant Website",
      category: "Frontend Development",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
    },
    {
      title: "Mobile Banking App",
      category: "App Design",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3",
    },
    {
      title: "Real Estate Platform",
      category: "Full Stack Development",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa",
    },
    {
      title: "Travel Booking System",
      category: "Web Application",
      image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828",
    },
  ];

  return (
    <div>
      <section className="py-24 bg-slate-950 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-600/20 blur-3xl rounded-full"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/20 blur-3xl rounded-full"></div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-4 py-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 text-indigo-400 text-sm font-semibold">
              OUR PORTFOLIO
            </span>

            <h2 className="mt-6 text-4xl md:text-5xl font-bold text-white">
              Our Latest
              <span className="block bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Creative Projects
              </span>
            </h2>

            <p className="mt-5 text-lg text-slate-400">
              Explore some of our recent projects showcasing innovative design,
              powerful development, and exceptional user experiences.
            </p>
          </div>

          {/* Portfolio Grid */}
          <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group overflow-hidden rounded-3xl bg-white/5 border border-white/10 backdrop-blur-lg hover:border-indigo-500/40 transition-all duration-500"
              >
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-72 object-cover group-hover:scale-110 transition duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent opacity-80"></div>

                  {/* Overlay Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-500">
                    <button className="px-6 py-3 rounded-xl bg-white text-slate-900 font-semibold shadow-lg">
                      View Project
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <span className="text-indigo-400 text-sm font-medium">
                    {project.category}
                  </span>

                  <h3 className="mt-3 text-2xl font-bold text-white">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-slate-400">
                    A modern digital solution crafted with performance,
                    scalability, and user experience in mind.
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center">
              <h3 className="text-4xl font-bold text-white">500+</h3>
              <p className="mt-2 text-slate-400">Projects Completed</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center">
              <h3 className="text-4xl font-bold text-white">250+</h3>
              <p className="mt-2 text-slate-400">Happy Clients</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center">
              <h3 className="text-4xl font-bold text-white">10+</h3>
              <p className="mt-2 text-slate-400">Years Experience</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center">
              <h3 className="text-4xl font-bold text-white">98%</h3>
              <p className="mt-2 text-slate-400">Client Satisfaction</p>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-24 text-center">
            <h3 className="text-3xl md:text-4xl font-bold text-white">
              Have a Project in Mind?
            </h3>

            <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
              Let's transform your ideas into a successful digital product with
              cutting-edge technologies and creative design.
            </p>

            <button className="mt-8 px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:scale-105 transition duration-300 shadow-xl">
              Start Your Project
            </button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default Portfolio;
