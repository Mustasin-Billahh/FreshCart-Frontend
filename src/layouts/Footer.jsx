import { Mail, Phone, MapPin } from "lucide-react";
import { FaFacebookF, FaGithub, FaLinkedinIn } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-16 bg-green-950 text-gray-300">

      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8">

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:pr-8">

            <Link
              to="/"
              className="inline-block text-2xl font-black tracking-tight text-white"
            >
              Fresh<span className="text-green-400">Cart</span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-6 text-gray-400">
              Fresh groceries, quality products, and a simple shopping
              experience delivered right to your doorstep.
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-3">

              <a
                href="#"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-gray-400 transition hover:bg-green-600 hover:text-white"
              >
                <FaFacebookF size={15} />
              </a>

              <a
                href="#"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-gray-400 transition hover:bg-green-600 hover:text-white"
              >
                <FaGithub size={16} />
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-gray-400 transition hover:bg-green-600 hover:text-white"
              >
                <FaLinkedinIn size={15} />
              </a>

            </div>

          </div>


          {/* Quick Links */}
          <div>

            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm">

              <li>
                <Link
                  to="/"
                  className="text-gray-400 transition hover:text-green-400"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/shop"
                  className="text-gray-400 transition hover:text-green-400"
                >
                  Shop
                </Link>
              </li>

              <li>
                <Link
                  to="/cart"
                  className="text-gray-400 transition hover:text-green-400"
                >
                  Cart
                </Link>
              </li>

              <li>
                <Link
                  to="/dashboard"
                  className="text-gray-400 transition hover:text-green-400"
                >
                  Dashboard
                </Link>
              </li>

            </ul>

          </div>


          {/* Support */}
          <div>

            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">
              Support
            </h3>

            <ul className="space-y-3 text-sm">

              <li>
                <a
                  href="#"
                  className="text-gray-400 transition hover:text-green-400"
                >
                  FAQ
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-gray-400 transition hover:text-green-400"
                >
                  Privacy Policy
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-gray-400 transition hover:text-green-400"
                >
                  Terms & Conditions
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="text-gray-400 transition hover:text-green-400"
                >
                  Contact Us
                </a>
              </li>

            </ul>

          </div>


          {/* Contact */}
          <div>

            <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-white">
              Get in Touch
            </h3>

            <div className="space-y-4">

              {/* Location */}
              <div className="flex items-start gap-3">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 text-green-400">
                  <MapPin size={17} />
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Location
                  </p>

                  <p className="mt-0.5 text-sm text-gray-300">
                    Dhaka, Bangladesh
                  </p>
                </div>

              </div>


              {/* Phone */}
              <div className="flex items-start gap-3">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 text-green-400">
                  <Phone size={17} />
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Phone
                  </p>

                  <p className="mt-0.5 text-sm text-gray-300">
                    +880 1234 567890
                  </p>
                </div>

              </div>


              {/* Email */}
              <div className="flex items-start gap-3">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5 text-green-400">
                  <Mail size={17} />
                </div>

                <div>
                  <p className="text-xs text-gray-500">
                    Email
                  </p>

                  <p className="mt-0.5 text-sm text-gray-300">
                    support@freshcart.com
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>


        {/* Trust Row */}
        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-gray-500">
            <span>Fresh Products</span>
            <span className="text-gray-700">•</span>
            <span>Fast Delivery</span>
            <span className="text-gray-700">•</span>
            <span>Secure Shopping</span>
          </div>

          <p className="text-xs text-gray-500">
            Built with care for better grocery shopping.
          </p>

        </div>

      </div>


      {/* Copyright */}
      <div className="border-t border-white/10">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-gray-500 sm:flex-row md:px-8">

          <p>
            © {currentYear} FreshCart. All rights reserved.
          </p>

          <p>
            Fresh groceries. Simple shopping.
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;