import { useState } from "react";
import { FiLink2, FiPlus } from "react-icons/fi";
import { IoIosMenu } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useStoreContext } from "../../contextApi/ContextApi";
import Button from "../ui/Button";

const Navbar = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { token, logout } = useStoreContext();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/login");
  };

  const navLinkClass = (targetPath) =>
    `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
      pathname === targetPath
        ? "bg-slate-100 text-ink"
        : "text-inkMuted hover:text-ink hover:bg-slate-50"
    }`;

  return (
    <header className="sticky top-0 z-40 h-16 bg-surface/95 backdrop-blur border-b border-borderSubtle">
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2.5"
          >
            <span className="w-8 h-8 rounded-lg bg-primaryBtn text-white flex items-center justify-center">
              <FiLink2 className="text-base" />
            </span>
            <span className="font-display font-bold text-lg tracking-tight text-ink">
              Linklet
            </span>
          </Link>

          <nav className="hidden sm:flex items-center gap-1">
            <Link to="/" className={navLinkClass("/")}>
              Home
            </Link>
            <Link to="/about" className={navLinkClass("/about")}>
              About
            </Link>
            {token && (
              <>
                <Link to="/dashboard" className={navLinkClass("/dashboard")}>
                  Dashboard
                </Link>
                <Link to="/links" className={navLinkClass("/links")}>
                  My Links
                </Link>
              </>
            )}
          </nav>
        </div>

        <div className="hidden sm:flex items-center gap-3">
          {token ? (
            <>
              <Button
                variant="primary"
                size="md"
                onClick={() => navigate("/links?create=true")}
              >
                <FiPlus className="text-base" />
                <span>New Link</span>
              </Button>
              <Button variant="secondary" size="md" onClick={handleLogout}>
                Log out
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="secondary"
                size="md"
                onClick={() => navigate("/login")}
              >
                Log in
              </Button>
              <Button
                variant="primary"
                size="md"
                onClick={() => navigate("/register")}
              >
                Get started
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="sm:hidden p-2 rounded-lg text-ink hover:bg-slate-100"
        >
          {menuOpen ? (
            <RxCross2 className="text-xl" />
          ) : (
            <IoIosMenu className="text-2xl" />
          )}
        </button>
      </div>

      {menuOpen && (
        <div className="sm:hidden bg-surface border-b border-borderSubtle px-4 py-4 space-y-2 shadow-sm">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className={`block ${navLinkClass("/")}`}
          >
            Home
          </Link>
          <Link
            to="/about"
            onClick={() => setMenuOpen(false)}
            className={`block ${navLinkClass("/about")}`}
          >
            About
          </Link>
          {token ? (
            <>
              <Link
                to="/dashboard"
                onClick={() => setMenuOpen(false)}
                className={`block ${navLinkClass("/dashboard")}`}
              >
                Dashboard
              </Link>
              <Link
                to="/links"
                onClick={() => setMenuOpen(false)}
                className={`block ${navLinkClass("/links")}`}
              >
                My Links
              </Link>
              <div className="pt-2 flex flex-col gap-2 border-t border-borderSubtle">
                <Button
                  variant="primary"
                  size="md"
                  className="w-full"
                  onClick={() => {
                    setMenuOpen(false);
                    navigate("/links?create=true");
                  }}
                >
                  <FiPlus className="text-base" />
                  <span>New Link</span>
                </Button>
                <Button
                  variant="secondary"
                  size="md"
                  className="w-full"
                  onClick={handleLogout}
                >
                  Log out
                </Button>
              </div>
            </>
          ) : (
            <div className="pt-2 flex flex-col gap-2 border-t border-borderSubtle">
              <Button
                variant="secondary"
                size="md"
                className="w-full"
                onClick={() => {
                  setMenuOpen(false);
                  navigate("/login");
                }}
              >
                Log in
              </Button>
              <Button
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => {
                  setMenuOpen(false);
                  navigate("/register");
                }}
              >
                Get started
              </Button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
