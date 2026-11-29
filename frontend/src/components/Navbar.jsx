
import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(
    Boolean(localStorage.getItem("token"))
  );

  const links = [
    ["Home", "#home"],
    ["Our Menu", "#menu"],
    ["Special Offers", "#offers"],
    ["Our Story", "#about"],
    ["Contact", "#contact"],
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setMenuOpen(false);
    window.location.href = "/login";
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#eee3d5] bg-[#fffdf9]/95 shadow-sm backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-10">
        <a href="#home" className="group flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#a94725] text-2xl text-white shadow-lg shadow-orange-900/20 transition group-hover:rotate-[-6deg]">
            ✦
          </span>

          <span>
            <span className="block text-2xl font-black tracking-tight text-[#30231d]">
              Quick<span className="text-[#b95732]">Bite.</span>
            </span>
            <span className="block text-[9px] font-semibold uppercase tracking-[0.25em] text-[#9b8170]">
              A taste above the ordinary
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map(([label, href], index) => (
            <a
              key={label}
              href={href}
              className={`relative py-2 text-[13px] font-semibold tracking-wide transition hover:text-[#b95732] ${
                index === 0 ? "text-[#b95732]" : "text-[#625249]"
              }`}
            >
              {label}
              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#b95732] transition-all duration-300 hover:w-full" />
            </a>
          ))}
        </div>

        {/* Desktop account buttons */}
        <div className="hidden items-center gap-3 lg:flex">
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="rounded-full border border-[#30231d] px-5 py-3 text-sm font-semibold text-[#30231d] transition hover:bg-[#f8eee4]"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/login"
              className="rounded-full border border-[#30231d] px-5 py-3 text-sm font-semibold text-[#30231d] transition hover:bg-[#f8eee4]"
            >
              Customer Login
            </Link>
          )}

          <Link
            to="/staff-login"
            className="rounded-full bg-[#30231d] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-[#a94725]"
          >
            Staff Login ↗
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-xl border border-[#eadbca] px-4 py-2 text-xl text-[#30231d] lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-[#eee3d5] bg-[#fffdf9] px-5 py-5 shadow-lg lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {links.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-[#625249] transition hover:bg-[#f8eee4] hover:text-[#a94725]"
              >
                {label}
              </a>
            ))}

            <div className="mt-3 grid grid-cols-2 gap-3">
              {isLoggedIn ? (
                <button
                  onClick={handleLogout}
                  className="rounded-xl border border-[#30231d] px-3 py-3 text-center text-sm font-bold text-[#30231d]"
                >
                  Logout
                </button>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl border border-[#30231d] px-3 py-3 text-center text-sm font-bold text-[#30231d]"
                >
                  Customer Login
                </Link>
              )}

              <Link
                to="/staff-login"
                onClick={() => setMenuOpen(false)}
                className="rounded-xl bg-[#a94725] px-3 py-3 text-center text-sm font-bold text-white"
              >
                Staff Login
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
