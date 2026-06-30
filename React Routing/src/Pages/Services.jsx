import Footer from "../Components/Footer";
function Services() {
  const services = [
    {
      icon: "💻",
      title: "Web Development",
      description:
        "Modern, fast and scalable websites built with the latest technologies.",
    },
    {
      icon: "📱",
      title: "Mobile Apps",
      description:
        "Cross-platform mobile applications with seamless user experiences.",
    },
    {
      icon: "🎨",
      title: "UI/UX Design",
      description:
        "Beautiful and user-friendly interfaces designed to engage users.",
    },
    {
      icon: "⚡",
      title: "Performance Optimization",
      description:
        "Improve speed, SEO, and overall performance of your digital products.",
    },
    {
      icon: "☁️",
      title: "Cloud Solutions",
      description:
        "Secure and scalable cloud infrastructure for modern businesses.",
    },
    {
      icon: "🔒",
      title: "Cyber Security",
      description:
        "Protect your applications and data with advanced security solutions.",
    },
  ];

  return (
    <div>
      <section className="py-24 bg-slate-950 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute top-0 left-0 w-80 h-80 bg-indigo-600/20 blur-3xl rounded-full"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/20 blur-3xl rounded-full"></div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-semibold">
              OUR SERVICES
            </span>

            <h2 className="mt-6 text-4xl md:text-5xl font-bold text-white">
              Solutions Designed For
              <span className="block bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Your Business Growth
              </span>
            </h2>

            <p className="mt-5 text-lg text-slate-400">
              We provide innovative digital solutions that help businesses
              improve efficiency, increase revenue, and build a strong online
              presence.
            </p>
          </div>

          {/* Services Grid */}
          <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:border-indigo-500/40 hover:-translate-y-2 transition-all duration-300"
              >
                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center text-3xl shadow-lg">
                  {service.icon}
                </div>

                {/* Content */}
                <h3 className="mt-6 text-2xl font-bold text-white">
                  {service.title}
                </h3>

                <p className="mt-4 text-slate-400 leading-relaxed">
                  {service.description}
                </p>

                {/* Button */}
                <button className="mt-6 flex items-center gap-2 text-indigo-400 font-semibold group-hover:text-indigo-300 transition">
                  Learn More
                  <span className="group-hover:translate-x-1 transition">
                    →
                  </span>
                </button>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-20 text-center">
            <div className="inline-block bg-gradient-to-r from-indigo-600 to-purple-600 p-[1px] rounded-3xl">
              <div className="bg-slate-950 rounded-3xl px-8 py-10">
                <h3 className="text-3xl font-bold text-white">
                  Ready To Start Your Project?
                </h3>

                <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
                  Let's work together to create innovative digital solutions
                  that help your business grow and succeed.
                </p>

                <button className="mt-8 px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:scale-105 transition duration-300 shadow-lg">
                  Get Free Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default Services;
