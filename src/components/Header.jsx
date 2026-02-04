import Logo from "../assets/logo.png";
import { NavLink, Link } from "react-router";
import { Menu } from "lucide-react";
import { useContext, useState } from "react";
import { X } from "lucide-react";
import Switch from "./Switch";
import Avatar from "./Avatar";
import { AuthContext } from "../context/AuthContext";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user } = useContext(AuthContext);

  return (
    <div className="bg-main fixed top-0 left-0 z-50 flex w-full justify-center shadow-2xs">
      <div className="flex w-full items-center justify-between px-3 py-2 md:px-4 lg:py-0 xl:max-w-325">
        <div>
          <Link
            onClick={() => setIsMenuOpen(false)}
            to="/"
            className="flex items-center gap-3"
          >
            <img
              className="h-10 object-cover md:h-12 xl:h-14"
              src={Logo}
              alt="logo"
            />
            <h1 className="text-brand text-xl font-semibold uppercase md:text-2xl xl:text-3xl">
              Bookstore
            </h1>
          </Link>
        </div>
        <nav
          className={`bg-main fixed -top-full left-0 -z-10 flex w-full items-center gap-8 px-4 py-3 shadow-md transition-all lg:static lg:z-0 lg:w-fit lg:bg-transparent lg:shadow-none ${isMenuOpen ? "top-14" : "-top-full"}`}
        >
          <ul className="flex flex-1 flex-col items-center gap-4 lg:flex-row">
            <li>
              <NavLink
                to="/"
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "text-brand hover:text-brand px-4 py-2 font-medium transition-all"
                    : "hover:text-brand text-primary px-4 py-2 font-medium transition-all"
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/all-books"
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "text-brand hover:text-brand px-4 py-2 font-medium transition-all"
                    : "hover:text-brand text-primary px-4 py-2 font-medium transition-all"
                }
              >
                All Books
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/add-book"
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "text-brand hover:text-brand px-4 py-2 font-medium transition-all"
                    : "hover:text-brand text-primary px-4 py-2 font-medium transition-all"
                }
              >
                Add Book
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/my-books"
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  isActive
                    ? "text-brand hover:text-brand px-4 py-2 font-medium transition-all"
                    : "hover:text-brand text-primary px-4 py-2 font-medium transition-all"
                }
              >
                My Books
              </NavLink>
            </li>
            <li>
              <Switch />
            </li>
            <li className="hidden lg:block">
              {user ? (
                <Avatar />
              ) : (
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="bg-brand inline-block rounded-full px-6 py-2 font-medium text-white opacity-90 transition-opacity hover:opacity-100"
                >
                  Login
                </Link>
              )}
            </li>
          </ul>
        </nav>
        <div className="flex items-center gap-4 lg:hidden">
          <div onClick={() => setIsMenuOpen(false)}>
            {user ? (
              <Avatar />
            ) : (
              <Link
                to="/login"
                onClick={() => setIsMenuOpen(false)}
                className="bg-brand inline-block rounded-full px-6 py-1.5 text-sm font-medium text-white opacity-90 transition-opacity hover:opacity-100 lg:py-2 lg:text-base"
              >
                Login
              </Link>
            )}
          </div>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="outline-0"
          >
            {isMenuOpen ? (
              <X className="text-primary size-6" />
            ) : (
              <Menu className="hover:text-[] text-primary size-6" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
