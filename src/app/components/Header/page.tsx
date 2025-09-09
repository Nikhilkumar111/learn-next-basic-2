import React from "react";
import Link from "next/link";

const Header = () => {
  return (
    <header className="bg-gray-900 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo / Brand */}
        <div className="text-2xl font-bold tracking-wide text-pink-400">
          MyWebsite
        </div>

        {/* Navigation */}
        <nav className="flex space-x-6 text-lg font-medium">
          <Link href="/Home" className="hover:text-pink-400 transition">
            Home
          </Link>
          <Link href="/About" className="hover:text-pink-400 transition">
            About
          </Link>
          <Link href="/Contact" className="hover:text-pink-400 transition">
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
