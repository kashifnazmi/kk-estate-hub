import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Home,
  Building2,
  Phone,
  Heart,
  LayoutDashboard,
  CalendarDays,
  Menu,
  X,
} from "lucide-react";

function Navbar({ wishlistCount }) {
  const [openMenu, setOpenMenu] = useState(false);

  const closeMenu = () => {
    setOpenMenu(false);
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo" onClick={closeMenu}>
        KK Estate Hub
      </Link>

      <button className="menu-btn" onClick={() => setOpenMenu(!openMenu)}>
        {openMenu ? <X size={26} /> : <Menu size={26} />}
      </button>

      <div className={openMenu ? "nav-links active" : "nav-links"}>
        <Link to="/" onClick={closeMenu}>
          <Home size={18} />
          Home
        </Link>

        <Link to="/properties" onClick={closeMenu}>
          <Building2 size={18} />
          Properties
        </Link>

        <Link to="/contact" onClick={closeMenu}>
          <Phone size={18} />
          Contact
        </Link>

        <Link to="/booking" onClick={closeMenu}>
          <CalendarDays size={18} />
          Booking
        </Link>

        <Link to="/wishlist" onClick={closeMenu}>
          <Heart size={18} />
          Wishlist
        </Link>

        <Link to="/admin-login" onClick={closeMenu}>
          <LayoutDashboard size={18} />
          Admin
        </Link>

        <div className="wishlist-badge">
          <Heart size={18} />
          {wishlistCount}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;