import Footer from "../Components/Footer";
function Contact() {
  return (
    <div>
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-block px-4 py-2 rounded-full bg-indigo-100 text-indigo-600 font-semibold text-sm">
              CONTACT US
            </span>

            <h2 className="mt-6 text-4xl md:text-5xl font-bold text-slate-900">
              Let's Start a Conversation
            </h2>

            <p className="mt-4 text-lg text-gray-600">
              Have a project in mind or need help with your business? We'd love
              to hear from you. Send us a message and our team will get back to
              you shortly.
            </p>
          </div>

          {/* Contact Section */}
          <div className="mt-16 grid lg:grid-cols-2 gap-12">
            {/* Left Side */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100 flex gap-5">
                <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 text-2xl">
                  📍
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-slate-900">
                    Office Address
                  </h3>
                  <p className="text-gray-600 mt-2">
                    123 Business Street, Lahore, Pakistan
                  </p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100 flex gap-5">
                <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 text-2xl">
                  📧
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-slate-900">
                    Email Address
                  </h3>
                  <p className="text-gray-600 mt-2">hello@yourcompany.com</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100 flex gap-5">
                <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600 text-2xl">
                  📞
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-slate-900">
                    Phone Number
                  </h3>
                  <p className="text-gray-600 mt-2">+92 300 1234567</p>
                </div>
              </div>

              {/* Working Hours */}
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-8 rounded-3xl shadow-xl">
                <h3 className="text-2xl font-bold">Business Hours</h3>

                <div className="mt-4 space-y-2">
                  <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                  <p>Saturday: 10:00 AM - 4:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </div>

            {/* Right Side Contact Form */}
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100">
              <h3 className="text-3xl font-bold text-slate-900">
                Send Us a Message
              </h3>

              <form className="mt-8 space-y-6">
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Full Name
                    </label>

                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      Email Address
                    </label>

                    <input
                      type="email"
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Subject
                  </label>

                  <input
                    type="text"
                    placeholder="Project Inquiry"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Message
                  </label>

                  <textarea
                    rows="5"
                    placeholder="Write your message here..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-lg hover:scale-[1.02] transition duration-300 shadow-lg"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default Contact;
