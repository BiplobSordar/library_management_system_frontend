import { NavLink } from "react-router-dom";
import { ModeToggle } from "./mode-toggle";
import { useState } from "react";
import { Book, BookPlus, ClipboardList, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const toggleMobile = () => setIsMobileOpen(!isMobileOpen);

  const links = [
    {
      to: "/books",
      label: "All Books",
      icon: <Book size={20} className="text-yellow-400" />,
    },
    {
      to: "/create-book",
      label: "Add Book",
      icon: <BookPlus size={20} className="text-green-400" />,
    },
    {
      to: "/borrow-summary",
      label: "Borrow Summary",
      icon: <ClipboardList size={20} className="text-blue-400" />,
    },
  ];

  return (
    <nav className="bg-gradient-to-r from-indigo-400 via-purple-500 to-gray-900 shadow sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <NavLink
          to="/"
          className="flex items-center gap-2 text-white font-bold text-2xl md:text-3xl hover:text-pink-400 transition-colors duration-300"
        >
          <Book size={28} className="text-green-400" />
          <span className="flex items-center">Library Management</span>
        </NavLink>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `flex items-center gap-1 px-3 py-1 rounded hover:bg-indigo-700/40 transition-all duration-300 ${
                  isActive
                    ? "bg-indigo-800/50 text-pink-300 font-semibold"
                    : "text-white"
                }`
              }
            >
              {link.icon}
              {link.label}
            </NavLink>
          ))}
          <ModeToggle />
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-2">
          <ModeToggle />
          <button
            onClick={toggleMobile}
            className="text-white p-2 rounded hover:bg-indigo-700/40 transition-colors duration-300"
          >
            {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div className="md:hidden bg-gray-900 rounded-b-lg shadow-inner flex flex-col gap-2 px-4 py-3 animate-slide-down">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={toggleMobile}
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2 rounded transition-colors duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-pink-500/20 to-purple-500/20 text-pink-300 font-semibold"
                    : "text-white hover:bg-indigo-700/40"
                }`
              }
            >
              {link.icon}
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}
