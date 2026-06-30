function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                D
              </div>
              <h2 className="text-2xl font-bold text-white">
                Dev<span className="text-indigo-500">Studio</span>
              </h2>
            </div>

            <p className="text-gray-400 leading-relaxed">
              We build modern, scalable, and high-performance web applications
              that help businesses grow faster.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-indigo-400 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition">
                  Services
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">Services</h3>

            <ul className="space-y-3">
              <li>
                <a href="#" className="hover:text-indigo-400 transition">
                  Web Development
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition">
                  UI/UX Design
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition">
                  React Development
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition">
                  SEO Optimization
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition">
                  Maintenance
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">Contact</h3>

            <ul className="space-y-3">
              <li>Email: hello@devstudio.com</li>
              <li>Phone: +92 300 1234567</li>
              <li>Lahore, Pakistan</li>
            </ul>

            {/* Social Icons */}
            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-indigo-600 flex items-center justify-center transition"
              >
                FB
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-indigo-600 flex items-center justify-center transition"
              >
                IG
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-indigo-600 flex items-center justify-center transition"
              >
                IN
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-indigo-600 flex items-center justify-center transition"
              >
                X
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 DevStudio. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:text-indigo-400 transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-indigo-400 transition">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
