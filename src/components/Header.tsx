import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";


const NavLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/Product" },
  { label: "About Us", href: "/aboutus" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/FAQ" },
];

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-shadow border-b-2 border-black/20 ${
        scrolled ? "shadow-md bg-white" : "bg-white"
      }`} 
    >
      <div className="max-w-[1440px] px-6 sm:px-6 lg:px-24 mx-auto lg:py-2">
        <div className="flex items-center justify-between h-22">
          {/* Left: Logo */}
          <div className="flex items-center">
            <a href="#" className="flex items-center gap-3">
              {/* Replace with your SVG logo */}
              <div className="text-2xl font-bold text-[#578404]">BRAND</div>
            </a>
          </div>

          {/* Center: Desktop nav */}
          <nav className="hidden md:flex space-x-8 items-center">
            {NavLinks.map((l) => (
              <Link
                key={l.label}
                to={l.href}
                className="text-[16px] text-gray-700 hover:text-[#578404] transition"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Right: Search + Icons */}
          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="hidden md:flex items-center bg-white border border-gray-200 rounded-full overflow-hidden shadow-inner">
              <input
                aria-label="Search products"
                className="px-4 py-3 w-64 text-sm outline-none"
                placeholder="Search Products"
              />
              <button className="px-6 py-4 bg-[#578404] from-[#578404] via-[#578404] via-75% to-white/80 text-white rounded-r-full [bg-size:100%_200%] [bg-position:0_0]">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>

            {/* Icons */}
            <div className="hidden md:flex items-center gap-3 text-gray-700">
              <button aria-label="User" className="p-2 rounded-full hover:bg-gray-100">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                  <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M4 20a8 8 0 0 1 16 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button aria-label="Cart" className="p-2 rounded-full hover:bg-gray-100">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                  <path d="M6 6h15l-1 7H7L6 6z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="10" cy="20" r="1" fill="currentColor"/>
                  <circle cx="18" cy="20" r="1" fill="currentColor"/>
                </svg>
              </button>
            </div>

            {/* Mobile hamburger */}
            <div className="md:hidden">
              <button
                onClick={() => setOpen((s) => !s)}
                aria-expanded={open}
                aria-label="Toggle menu"
                className="p-2 rounded-md inline-flex items-center justify-center text-gray-700 hover:bg-gray-100"
              >
                <svg className={`w-6 h-6 transition-transform ${open ? "transform rotate-90" : ""}`} viewBox="0 0 24 24" fill="none">
                  <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t border-gray-200 bg-white/95"
          >
            <div className="px-4 py-4 space-y-2">
              {NavLinks.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block px-2 py-2 rounded hover:bg-gray-50 text-gray-700"
                >
                  {l.label}
                </a>
              ))}

              <div className="pt-2">
                <input
                  aria-label="Search"
                  className="w-full px-3 py-2 border rounded"
                  placeholder="Search Products"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
export default Header;