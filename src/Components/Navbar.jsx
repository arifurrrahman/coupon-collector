import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AuthContext } from "../Provider/AuthProvider";
import { IoMdHome } from "react-icons/io";
import { MdDeveloperMode } from "react-icons/md";
import { CgProfile } from "react-icons/cg";
import { TbBrandShopee } from "react-icons/tb";


const Navbar = () => {
  const { user, handleLogOut } = useContext(AuthContext)
  const links = (
    <>
      <ul className="menu menu-horizontal px-1 z-10 relative gap-4">
        <NavLink to='/' className='btn'><IoMdHome></IoMdHome> Home</NavLink>
        <NavLink to='/brand' className='btn'><TbBrandShopee />Brands</NavLink>
        <NavLink to='/profile' className='btn'><CgProfile />My Profile</NavLink>
        <NavLink to='/' className='btn'><MdDeveloperMode></MdDeveloperMode> About Dev</NavLink>
      </ul>
    </>
  )
  return (
    <div>
      <div className="navbar bg-[#003366] shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden p-0">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-38 p-2 shadow">
              {links}
            </ul>
          </div>
          <NavLink to='/' className="btn btn-ghost lg:text-xl text-lg text-white">CouponNest</NavLink>
        </div>
        <div className="navbar-center hidden lg:flex">
          {links}
        </div>
        <div className="navbar-end gap-4">
          {user && user?.email ?
            <>
              <div className="flex md:flex-row flex-col items-center gap-4">
                <div className="flex flex-col items-center justify-center">
                  <img src={user.photoURL} alt="" />
                  <p className="lg:text-lg text-xs font-bold text-white">{user?.email}</p>
                </div>
                <NavLink onClick={handleLogOut} className='btn'>Log Out</NavLink></div></> : <><NavLink to='/auth/login' className="btn">Log in</NavLink>
              <NavLink to='/auth/registration' className="btn">Registration</NavLink></>
          }

        </div>
      </div>
    </div>
  );
};






export default Navbar;