import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <div className="w-screen py-[100px] md:py-[220px] bg-[url('https://stellaswap.com/images/background_hero.png')] bg-cover bg-center text-[#fff]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10">

          {/* LEFT SECTION */}
          <section className="max-w-[600px] md:p-[100px]">
            <h1 className="font-[800] text-[2em] sm:text-[3em] md:text-[4em] leading-[1.2em]">
              Your One-Stop DEX
            </h1>

            <div className="pl-2">
              <h2 className="mt-10 font-light leading-8 sm:leading-10 tracking-wider text-[1.3em] md:text-[1.75rem]">
                Trade, earn & liquid stake on Polkadot's leading decentralized exchange
              </h2>

              {/* ICON ROW */}
              <div className="flex flex-wrap items-center gap-4 mt-3 font-light tracking-wide pointer-events-none select-none">
                <p className="flex items-center gap-2">
                  <span>Built on</span>
                  <img src="https://stellaswap.com/logos/moonbeam.svg" className="h-[16px]" />
                </p>

                <p className="flex items-center gap-1 pl-[8px]">
                  <span>Secured by</span>
                  <img src="https://stellaswap.com/logos/polkadot.svg" className="h-[26px]" />
                </p>

                <p className="flex items-center gap-2">
                  <span>EVM Supported</span>
                  <img src="https://stellaswap.com/logos/metamask.svg" className="h-[30px]" />
                </p>
              </div>

              {/* BUTTONS */}
              <div className="grid grid-cols-2 gap-2 mt-14 w-fit">
                <div className="flex items-center justify-end">
                  <Link to="/wallet" className="btn bg-pink-600  py-[8px] px-[28px] rounded-[10px]">
                    Trade Now
                  </Link>
                </div>

                <div className="flex items-center justify-start">
                  <Link to="/wallet" className="btn btn-stella-outline border-2 rounded-[10px] border-pink-600 py-[8px] px-[28px]">
                    Stake DOT
                  </Link>
                </div>
              </div>

              {/* SOCIAL ICONS */}
              <ul className="flex items-center gap-3 mt-4 text-center">
                {/* Repeat icon structure but route to /wallet */}
                <li><Link to="/wallet" className="text-[#fff]"><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 1024 1024" height="24" width="24"><path d="M928 254.3c-30.6 13.2..."/></svg></Link></li>
                <li><Link to="/wallet" className="text-[#fff]"><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 1024 1024" height="24" width="24"><path d="M511.6 76.3C264.3..."/></svg></Link></li>
                <li><Link to="/wallet" className="text-[#fff]"><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="24" width="24"><path d="M124 80v322..."/></svg></Link></li>
                <li><Link to="/wallet" className="text-[#fff]"><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 1024 1024" height="24" width="24"><path d="M584 548a36..."/></svg></Link></li>
                <li><Link to="/wallet" className="text-[#fff]"><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="24" width="24"><path d="M13.54 12a6.8..."/></svg></Link></li>
                <li><Link to="/wallet" className="text-[#fff]"><svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="24" width="24"><path d="M20.317 4.3698..."/></svg></Link></li>
              </ul>
            </div>
          </section>

          {/* RIGHT SECTION IMAGE */}
          <section className="relative flex justify-center items-center max-w-[430px] mx-auto lg:pr-10">
            <img src="https://stellaswap.com/images/planet.png" className="pointer-events-none select-none" />

            <div className="w-full absolute top-[50%] translate-y-[-50%] left-[50%] translate-x-[-50%] lg:translate-x-[-55%] text-center">
              <p className="text-[1.3rem]">Cumulative Trading Volume</p>
              <p className="text-[2.5rem] font-bold">$ 2,327,376,715</p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
};

export default Hero;
