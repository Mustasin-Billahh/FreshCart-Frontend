import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ShoppingCart, User } from "lucide-react";

import useAuth from "../hooks/useAuth";
import useCart from "../hooks/useCart";


const Navbar = () => {
  const [open, setOpen] = useState(false);

  const { user, logout } = useAuth();
  const { cart } = useCart();


  const navLinks = (
    <>
      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive ? "text-green-600 font-semibold" : "hover:text-green-600"
        }
      >
        Home
      </NavLink>

      <NavLink
        to="/admin/products"
        className={({ isActive }) =>
          isActive ? "text-green-600 font-semibold" : "hover:text-green-600"
        }
      >
        Products
      </NavLink>

      

      {user && (
        <NavLink
          to="/admin/orders"
          className={({ isActive }) =>
            isActive ? "text-green-600 font-semibold" : "hover:text-green-600"
          }
        >
          Orders
        </NavLink>
      )}

      {user?.role === "admin" && (
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive ? "text-green-600 font-semibold" : "hover:text-green-600"
          }
        >
          Dashboard
        </NavLink>
      )}
    </>
  );


  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">

      <nav className="max-w-7xl mx-auto flex items-center justify-between px-5 py-4">

        {/* Logo */}
        <Link 
          to="/" 
          className="text-2xl font-bold text-green-600"
        >
          FreshCart
        </Link>


        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks}
        </div>


        {/* Right Side */}
        <div className="hidden md:flex items-center gap-5">

          {/* Cart */}
          <Link 
            to="/cart"
            className="relative"
          >
            <ShoppingCart size={24}/>

            {cart?.length > 0 && (
              <span className="
                absolute -top-2 -right-2
                bg-green-600 text-white
                text-xs rounded-full
                w-5 h-5 flex items-center justify-center
              ">
                {cart.length}
              </span>
            )}

          </Link>


          {user ? (
            <div className="flex items-center gap-3">

              <span className="flex items-center gap-1">
                <User size={18}/>
                {user.name}
              </span>

              <button
                onClick={logout}
                className="
                  bg-red-500
                  text-white
                  px-4 py-2
                  rounded-lg
                  hover:bg-red-600
                "
              >
                Logout
              </button>

            </div>
          ) : (

            <Link
              to="/auth/login"
              className="
                bg-green-600
                text-white
                px-4 py-2
                rounded-lg
                hover:bg-green-700
              "
            >
              Login
            </Link>

          )}

        </div>



        {/* Mobile Button */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X/> : <Menu/>}
        </button>

      </nav>


      {/* Mobile Menu */}
      {open && (
        <div className="
          md:hidden
          flex flex-col
          gap-5
          px-5
          pb-5
        ">

          {navLinks}


          <Link 
            to="/cart"
            className="flex items-center gap-2"
          >
            <ShoppingCart size={20}/>
            Cart ({cart?.length || 0})
          </Link>


          {user ? (
            <button
              onClick={logout}
              className="
                text-left
                text-red-600
              "
            >
              Logout
            </button>
          ) : (
            <Link to="/auth/login">
              Login
            </Link>
          )}

        </div>
      )}

    </header>
  );
};


export default Navbar;