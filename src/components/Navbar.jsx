import React from "react";

const Navbar = () => {
  return (
    <>
      <div className="navbar  flex flex-wrap justify-between items-center px-4 sm:px-6 md:px-8 lg:px-16 xl:px-20 2xl:px-24">
        {/* Left side */}
        <div className="navbar-start">
          {/* Mobile dropdown */}
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-48 p-2 shadow"
            >
              <li>
                <a>Home</a>
              </li>
              <li>
                <a>FAQ</a>
              </li>
              <li>
                <a>Changelog</a>
              </li>
              <li>
                <a>Blog</a>
              </li>
              <li>
                <a>Download</a>
              </li>
              <li>
                <a>Contact</a>
              </li>
            </ul>
          </div>

          {/* Logo / title */}
          <a className="btn btn-ghost text-sm sm:text-base md:text-xl font-semibold mr-[-8px]">
            CS — Ticket System
          </a>
        </div>

        {/* Right side */}
        <div className="navbar-end flex items-center gap-2 sm:gap-4">
          {/* Desktop menu */}
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal px-1 text-sm md:text-base">
              <li>
                <a>Home</a>
              </li>
              <li>
                <a>FAQ</a>
              </li>
              <li>
                <a>Changelog</a>
              </li>
              <li>
                <a>Blog</a>
              </li>
              <li>
                <a>Download</a>
              </li>
              <li>
                <a>Contact</a>
              </li>
            </ul>
          </div>

          {/* New Ticket Button */}
          <a className="btn btn-sm sm:btn-md bg-gradient-to-r from-[#6c47ff] to-[#a26aff] text-white whitespace-nowrap">
            + New Ticket
          </a>
        </div>
      </div>
    </>
  );
};

export default Navbar;
