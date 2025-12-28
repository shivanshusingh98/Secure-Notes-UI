import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { IoMenu } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";
import { useMyContext } from "../store/ContextApi";

const Navbar = () => {
  const [headerToggle, setHeaderToggle] = useState(false);
  const pathName = useLocation().pathname;
  const navigate = useNavigate();
  const { token, setToken, setCurrentUser, isAdmin, setIsAdmin } = useMyContext();

  const handleLogout = () => {
    localStorage.removeItem("JWT_TOKEN");
    localStorage.removeItem("USER");
    localStorage.removeItem("CSRF_TOKEN");
    localStorage.removeItem("IS_ADMIN");
    setToken(null);
    setCurrentUser(null);
    setIsAdmin(false);
    navigate("/login");
  };

  const navItemStyle = (path) =>
    `px-4 py-2 rounded-md cursor-pointer font-medium transition-all duration-300
     ${
       pathName === path
         ? "text-white bg-white/10 shadow-md"
         : "text-white/80 hover:text-white hover:bg-white/20"
     }`;

  return (
    <header className="sticky top-0 z-50 shadow-lg bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364]">
      <nav className="max-w-7xl mx-auto px-4 lg:px-10 flex items-center justify-between h-16">
        <Link to="/">
          <h3 className="text-3xl font-dancingScript text-white">Secure Notes</h3>
        </Link>

        <ul className="lg:flex hidden gap-4 items-center">
          {token && (
            <>
              <Link to="/notes">
                <li className={navItemStyle("/notes")}>My Notes</li>
              </Link>
              <Link to="/create-note">
                <li className={navItemStyle("/create-note")}>Create Note</li>
              </Link>
            </>
          )}
          <Link to="/contact">
            <li className={navItemStyle("/contact")}>Contact</li>
          </Link>
          <Link to="/about">
            <li className={navItemStyle("/about")}>About</li>
          </Link>
          {token ? (
            <>
              <Link to="/profile">
                <li className={navItemStyle("/profile")}>Profile</li>
              </Link>
              {isAdmin && (
                <Link to="/admin/users">
                  <li className={navItemStyle("/admin")}>Admin</li>
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-md bg-red-700 text-white font-semibold hover:bg-red-600 transition-all duration-300"
              >
                Logout
              </button>
            </>
          ) : (
            <Link to="/signup">
              <li className="px-4 py-2 rounded-md bg-white/20 text-white font-semibold hover:bg-white/30 transition-all duration-300">
                SignUp
              </li>
            </Link>
          )}
        </ul>

        {/* Mobile Menu Toggle */}
        <span
          onClick={() => setHeaderToggle(!headerToggle)}
          className="lg:hidden cursor-pointer text-white"
        >
          {headerToggle ? <RxCross2 className="text-2xl" /> : <IoMenu className="text-2xl" />}
        </span>

        {/* Mobile Menu */}
        {headerToggle && (
          <ul className="absolute left-0 top-16 w-full flex flex-col gap-2 px-4 py-4 lg:hidden bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364]">
            {token && (
              <>
                <Link to="/notes">
                  <li className={navItemStyle("/notes")}>My Notes</li>
                </Link>
                <Link to="/create-note">
                  <li className={navItemStyle("/create-note")}>Create Note</li>
                </Link>
              </>
            )}
            <Link to="/contact">
              <li className={navItemStyle("/contact")}>Contact</li>
            </Link>
            <Link to="/about">
              <li className={navItemStyle("/about")}>About</li>
            </Link>
            {token ? (
              <>
                <Link to="/profile">
                  <li className={navItemStyle("/profile")}>Profile</li>
                </Link>
                {isAdmin && (
                  <Link to="/admin/users">
                    <li className={navItemStyle("/admin")}>Admin</li>
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 rounded-md bg-red-700 text-white font-semibold hover:bg-red-600 transition-all duration-300"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link to="/signup">
                <li className="px-4 py-2 rounded-md bg-white/20 text-white font-semibold hover:bg-white/30 transition-all duration-300">
                  SignUp
                </li>
              </Link>
            )}
          </ul>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
