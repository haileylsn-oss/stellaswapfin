import React, { useState } from "react";
import { Link } from "react-router-dom";


const Header = () => {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <header className="w-screen z-[99999] sticky md:fixed top-0 py-[22px] px-[28px] transition-[background-color] duration-500 bg-[#0C1125]  text-white font-thin tracking-wide grid grid-cols-1 md:grid-cols-[auto_1fr] gap-y-8 gap-x-14">
      
      {/* Left: Logo + Mobile Menu Button */}
      <div className="flex items-center justify-between w-full gap-8 md:w-auto">
        <Link to="/wallet">
          <img
            className="h-[36px] shrink-0 select-none pointer-events-none"
            src='https://stellaswap.com/logos/stellaswap.svg'
            alt="Logo"
          />
        </Link>

       
       <div >
          <Link
        to="/wallet"
        className="flex-row pointer relative inline-flex cursor-pointer items-center justify-center gap-2 rounded font-semibold bg-pink-500 text-black text-aquamarine-1000 hover:bg-background-600 h-6 px-4  text-sm  mr-3 sm:hidden"
      >
        Connect Wallet
      </Link>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setOpenMenu(!openMenu)}
          className="inline-flex md:hidden items-center justify-center text-[#F7F6F7] outline-none"
        >
          <svg
            className="block w-6 h-6"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div></div> 

      {/* Desktop Menu */}
      <div className="ml-12 md:ml-0 md:flex md:flex-row md:items-center justify-between gap-4 hidden md:block">

        <Link to="/wallet" className="text-[#F7F6F7] hover:text-[#e2107b] font-light">Swap</Link>
        <Link to="/wallet" className="text-[#F7F6F7] font-light">Pool</Link>
        <Link to="/wallet" className="text-[#F7F6F7] hover:text-[#e2107b] font-light">Stake</Link>
        <Link to="/wallet" className="text-[#F7F6F7] hover:text-[#e2107b] font-light">Bridge</Link>
        <Link to="/wallet" className="text-[#F7F6F7] font-light">LSD</Link>

        <Link to="/wallet" className="text-[#F7F6F7] font-light relative">
          veSTELLA
          <span className="absolute top-[-14px] right-[-10px] text-[#00E676] text-xs">🔥new</span>
        </Link>

        <div className="inline-block w-[30%]"></div>

        <Link to="/wallet" className="text-[#F7F6F7] font-light hidden lg:block">
          Docs
        </Link>

        <Link
          to="/wallet"
          className="btn btn-stella !py-[4px] bg-pink-600 rounded !px-[18px] shrink-0 hidden md:block"
        >
         Connect Wallet
        </Link>
      </div>

      {/* Mobile Dropdown Menu */}
      {openMenu && (
        <div className="md:hidden space-y-4">
          <Link to="/wallet" className="block text-white">Swap</Link>
          <Link to="/wallet" className="block text-white">Pool</Link>
          <Link to="/wallet" className="block text-white">Stake</Link>
          <Link to="/wallet" className="block text-white">Bridge</Link>
          <Link to="/wallet" className="block text-white">LSD</Link>
          <Link to="/wallet" className="block text-white">veSTELLA</Link>
          <Link to="/wallet" className="block text-white">Docs</Link>

          <Link
            to="/wallet"
            className="inline-block bg-pink-600 px-4 py-2 rounded-md"
          >
            Connect Wallet
          </Link>
        </div>
      )}
    </header>
  );
};

export default Header;
