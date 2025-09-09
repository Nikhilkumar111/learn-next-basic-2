import React from "react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-slate-800 text-slate-300 py-4 mt-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand / About */}
        <div className="text-center md:text-left">
          <h2 className="text-xl font-bold text-indigo-400">MyWebsite</h2>
          <p className="text-xs text-slate-400 mt-1">
            Modern web apps with Next.js & React.
          </p>
        </div>

        {/* Quick Links */}
        <ul className="flex flex-wrap justify-center md:justify-start gap-4 text-sm">
          <li>
            <Link href="/" className="hover:text-indigo-300 transition">
              Home
            </Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-indigo-300 transition">
              About
            </Link>
          </li>
          <li>
            <Link href="/services" className="hover:text-indigo-300 transition">
              Services
            </Link>
          </li>
          <li>
            <Link href="/contact" className="hover:text-indigo-300 transition">
              Contact
            </Link>
          </li>
        </ul>

        {/* Social Links */}
        <div className="flex space-x-4 text-sm">
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-300 transition"
          >
            Twitter
          </a>
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-300 transition"
          >
            Facebook
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-300 transition"
          >
            Instagram
          </a>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-700 mt-4 pt-2 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} MyWebsite. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
