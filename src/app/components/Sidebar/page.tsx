import Link from "next/link";
import React from "react";

const Sidebar = () => {
  return (
    <aside className="w-60 bg-slate-800 text-slate-200 min-h-screen p-5 shadow-lg">
      {/* Sidebar Title */}
      <h2 className="text-xl font-bold text-indigo-400 mb-6 text-center">
        Sidebar Menu
      </h2>

      {/* Nav Links */}
      <nav className="space-y-3">
        <Link
          href="/Technology"
          className="block px-3 py-2 rounded-md bg-slate-700 hover:bg-indigo-500 hover:text-white transition"
        >
          Technology
        </Link>
        <Link
          href="/Design"
          className="block px-3 py-2 rounded-md bg-slate-700 hover:bg-indigo-500 hover:text-white transition"
        >
          Design
        </Link>
        <Link
          href="/Business"
          className="block px-3 py-2 rounded-md bg-slate-700 hover:bg-indigo-500 hover:text-white transition"
        >
          Business
        </Link>
      </nav>
    </aside>
  );
};

export default Sidebar;
