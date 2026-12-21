import { FiLink2 } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useStoreContext } from "../../contextApi/ContextApi";

const Footer = () => {
  const { token } = useStoreContext();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-surface border-t border-borderSubtle">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-lg bg-primaryBtn text-white flex items-center justify-center">
            <FiLink2 className="text-sm" />
          </span>
          <span className="font-display font-bold text-base text-ink">
            Linklet
          </span>
          <span className="text-xs text-inkSubtle ml-2">
            Simple link management & analytics
          </span>
        </div>

        <div className="flex items-center gap-6 text-xs font-medium text-inkMuted">
          <Link to="/" className="hover:text-ink transition-colors">
            Home
          </Link>
          <Link to="/about" className="hover:text-ink transition-colors">
            About
          </Link>
          <Link
            to={token ? "/dashboard" : "/login"}
            className="hover:text-ink transition-colors"
          >
            {token ? "Dashboard" : "Log in"}
          </Link>
        </div>

        <p className="text-xs text-inkSubtle">
          &copy; {currentYear} Linklet. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
