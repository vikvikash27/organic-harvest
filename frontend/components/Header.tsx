import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAppContext } from "../hooks/useAppContext";
import Icon from "./common/Icon";

const Header: React.FC = () => {
  const { cart, user, isAdmin, logout } = useAppContext();
  const navigate = useNavigate();
  const cartItemCount = cart.reduce((count, item) => count + item.quantity, 0);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const activeLinkStyle = {
    color: "#16a34a", // primary-dark
    fontWeight: "600",
  };

  return (
    <header className="bg-surface shadow-sm sticky top-0 z-50">
      <nav className="container mx-auto px-4 md:px-6 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <img
            src="https://picsum.photos/seed/logo/40/40"
            alt="Organic Harvest Logo"
            className="h-8 w-8 rounded-full"
          />
          <span className="text-xl font-bold text-primary-dark">
            Organic Harvest
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <NavLink
            to="/"
            style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}
            className="text-muted hover:text-primary transition-colors"
          >
            Home
          </NavLink>
          {isAdmin && (
            <NavLink
              to="/admin"
              style={({ isActive }) => (isActive ? activeLinkStyle : undefined)}
              className="text-muted hover:text-primary transition-colors"
            >
              Dashboard
            </NavLink>
          )}
        </div>

        <div className="flex items-center gap-4">
          <Link
            to="/cart"
            className="relative text-muted hover:text-primary transition-colors"
          >
            <Icon name="cart" className="w-7 h-7" />
            {cartItemCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-secondary text-on-secondary text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {cartItemCount}
              </span>
            )}
          </Link>

          {user ? (
            <div className="relative group">
              <Link to="/profile">
                <button className="flex items-center gap-2 text-muted hover:text-primary transition-colors">
                  <Icon name="user" className="w-7 h-7" />
                </button>
              </Link>
              <div className="absolute right-0 mt-2 w-48 bg-surface rounded-md shadow-lg py-1 z-20 hidden group-hover:block">
                <Link
                  to="/profile"
                  className="block px-4 py-2 text-sm text-on-surface hover:bg-background"
                >
                  My Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left block px-4 py-2 text-sm text-on-surface hover:bg-background"
                >
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <Link
              to="/login"
              className="px-4 py-2 text-sm font-medium text-on-primary bg-primary rounded-md hover:bg-primary-dark transition-colors"
            >
              Login
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;
