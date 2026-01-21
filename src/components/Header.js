import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import logo from '../assets/logo_white_bg.png';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinkClass = (isActive) =>
    `block px-4 py-2 text-sm font-semibold rounded-full transition-all duration-200 ${
      isActive
        ? 'bg-slate-900 text-white shadow-md md:bg-transparent md:text-slate-900 md:shadow-none md:border-b-2 md:border-slate-900'
        : 'text-slate-600 hover:text-slate-900 hover:bg-white/70 md:hover:bg-transparent'
    }`;

  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-slate-200/60 bg-white/80 backdrop-blur-xl shadow-[0_10px_30px_rgba(15,23,42,0.08)] transition-all duration-300">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <NavLink to="/" className="flex items-center gap-3">
          <img src={logo} className="h-14 w-14 rounded-2xl bg-white/70 p-2 shadow-inner" alt="Logo" />
          <span className="text-lg font-bold tracking-tight text-slate-900">STEM RoboAI</span>
        </NavLink>
        <button
          onClick={() => setIsOpen(!isOpen)}
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-600 shadow-sm transition-all duration-200 hover:border-slate-300 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-300 md:hidden"
          aria-controls="navbar-default"
          aria-expanded={isOpen}
        >
          <span className="sr-only">Open main menu</span>
          <svg className="h-5 w-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 1h15M1 7h15M1 13h15" />
          </svg>
        </button>
        <div className={`${isOpen ? 'block' : 'hidden'} w-full md:flex md:w-auto`} id="navbar-default">
          <ul className="mt-6 flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white/90 p-4 font-medium shadow-xl md:mt-0 md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0 md:shadow-none">
            <li>
              <NavLink to="/" className={({ isActive }) => navLinkClass(isActive)} end>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={({ isActive }) => navLinkClass(isActive)}>
                About
              </NavLink>
            </li>
            <li>
              <NavLink to="/program" className={({ isActive }) => navLinkClass(isActive)}>
                Products and Services
              </NavLink>
            </li>
            <li>
              <NavLink to="/careers" className={({ isActive }) => navLinkClass(isActive)}>
                Careers
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={({ isActive }) => navLinkClass(isActive)}>
                Contact
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;