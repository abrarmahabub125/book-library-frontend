// Footer.jsx
import { Facebook, Youtube, Twitter, Instagram, Linkedin } from "lucide-react";
import { Link } from "react-router";
const Footer = () => {
  return (
    <footer className="bg-main text-secondary border-secondaryBg border-t">
      {/* Main Footer Links */}
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Column 1 - For Patients */}
          <div>
            <h4 className="text-primary mb-5 text-sm font-semibold tracking-wider uppercase">
              Important Links
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="hover:text-brand transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/all-books"
                  className="hover:text-brand transition-colors"
                >
                  All Books
                </Link>
              </li>
              <li>
                <Link
                  to="/add-book"
                  className="hover:text-brand transition-colors"
                >
                  Add Book
                </Link>
              </li>
              <li>
                <Link
                  to="/my-books"
                  className="hover:text-brand transition-colors"
                >
                  My Books
                </Link>
              </li>
              <li>
                <Link
                  to="/not-found"
                  className="hover:text-brand transition-colors"
                >
                  404 page
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="hover:text-brand transition-colors"
                >
                  Login
                </Link>
              </li>
              <li>
                <Link
                  to="/signup"
                  className="hover:text-brand transition-colors"
                >
                  Sign Up
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2 - For Doctors */}
          <div>
            <h4 className="text-primary mb-5 text-sm font-semibold tracking-wider uppercase">
              Categories
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <p className="hover:text-brand transition-colors">Fiction</p>
              </li>
              <li>
                <p className="hover:text-brand transition-colors">
                  Non-Fiction
                </p>
              </li>
              <li>
                <p className="hover:text-brand transition-colors">Science</p>
              </li>
              <li>
                <p className="hover:text-brand transition-colors">History</p>
              </li>
              <li>
                <p className="hover:text-brand transition-colors">Technology</p>
              </li>
              <li>
                <p className="hover:text-brand transition-colors">
                  Self Development
                </p>
              </li>
            </ul>
          </div>

          {/* Column 3 - General */}
          <div>
            <h4 className="text-primary mb-5 text-sm font-semibold tracking-wider uppercase">
              Legal Policy
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <p className="hover:text-brand transition-colors">About Us</p>
              </li>
              <li>
                <p className="hover:text-brand transition-colors">
                  Terms & Conditions
                </p>
              </li>
              <li>
                <p className="hover:text-brand transition-colors">
                  Privacy Policy
                </p>
              </li>
              <li>
                <p className="hover:text-brand transition-colors">Partners</p>
              </li>
            </ul>
          </div>

          {/* Column 4 - Social Media */}
          <div>
            <h4 className="text-primary mb-5 text-sm font-semibold tracking-wider uppercase">
              Social Media
            </h4>
            <div className="mt-2 flex items-center space-x-5">
              <a
                href="https://www.facebook.com/mr.abrar.mahabub"
                target="_blank"
                className="hover:text-brand text-xl transition-colors"
              >
                <Facebook />
              </a>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                className="hover:text-brand text-xl transition-colors"
              >
                <Youtube />
              </a>
              <a
                href="https://www.instagram.com/mr.abrar_mahabub/"
                target="_blank"
                className="hover:text-brand text-xl transition-colors"
              >
                <Instagram />
              </a>
              <a
                href="https://www.linkedin.com/in/abrarmahabub11/"
                target="_blank"
                className="hover:text-brand text-xl transition-colors"
              >
                <Linkedin />
              </a>
              <a
                href="https://x.com/abrar_mahabub"
                target="_blank"
                className="hover:text-brand text-xl transition-colors"
              >
                <Twitter />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-tertiaryBg bg-main border-t">
        <div className="text-secondary mx-auto max-w-7xl px-6 py-6 text-center text-sm md:flex md:items-center md:justify-center">
          <div className="mb-3 md:mb-0">
            Copyright © 2025 by Book Store. All Rights Reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
