function Banner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950">
      {/* Background Blur Effects */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-indigo-600/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-flex items-center px-4 py-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-sm font-medium">
              🚀 Trusted by 500+ Businesses
            </span>

            <h1 className="mt-6 text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight text-white">
              Build Modern
              <span className="block bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Digital Experiences
              </span>
            </h1>

            <p className="mt-6 text-lg text-slate-300 leading-relaxed max-w-xl">
              We create stunning websites, scalable applications, and innovative
              digital solutions that help businesses grow faster and stand out
              in today's competitive market.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <button className="px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition duration-300 shadow-lg shadow-indigo-600/30">
                Get Started
              </button>

              <button className="px-8 py-4 rounded-xl border border-slate-700 text-white hover:bg-slate-800 transition duration-300">
                View Portfolio
              </button>
            </div>

            {/* Stats */}
            <div className="mt-14 flex flex-wrap gap-10">
              <div>
                <h3 className="text-3xl font-bold text-white">500+</h3>
                <p className="text-slate-400">Projects Completed</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-white">98%</h3>
                <p className="text-slate-400">Client Satisfaction</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-white">10+</h3>
                <p className="text-slate-400">Years Experience</p>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="relative">
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>

              <div className="space-y-5">
                <div className="h-4 rounded-full bg-slate-700 w-3/4"></div>
                <div className="h-4 rounded-full bg-slate-700"></div>
                <div className="h-4 rounded-full bg-slate-700 w-5/6"></div>

                <div className="grid grid-cols-2 gap-4 mt-8">
                  <div className="h-32 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600"></div>
                  <div className="h-32 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600"></div>
                </div>

                <div className="h-24 rounded-2xl bg-slate-800 mt-4"></div>
              </div>
            </div>

            {/* Floating Cards */}
            <div className="absolute -top-6 -left-6 bg-white text-slate-900 px-5 py-4 rounded-2xl shadow-xl">
              <p className="text-sm font-medium">Revenue Growth</p>
              <h3 className="text-2xl font-bold">+120%</h3>
            </div>

            <div className="absolute -bottom-6 -right-6 bg-indigo-600 text-white px-5 py-4 rounded-2xl shadow-xl">
              <p className="text-sm">Active Clients</p>
              <h3 className="text-2xl font-bold">250+</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Banner;
