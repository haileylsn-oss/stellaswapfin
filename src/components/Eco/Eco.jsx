import React from "react";
import { Link } from "react-router-dom";


const pools = [
  {
    id: "0x71785b1a85b158ef7b59ef4c0feb72430cc3de12",
    tokenA: "USDC",
    tokenB: "USDt",
    tokenAName: "USDC",
    tokenBName: "USDt",
    tokenATag: ".xc",
    tokenBTag: "",
    version: "v4",
    tvl: "$ 1.65 M",
    volume: "$ 151.73 K",
    apr: "12.11 %",
    logoA: "https://raw.githubusercontent.com/stellaswap/assets/main/tokenlist/0xFFfffffF7D2B0B761Af01Ca8e25242976ac0aD7D/logo.png",
    logoB: "https://raw.githubusercontent.com/stellaswap/assets/main/tokenlist/0xFFFFFFfFea09FB06d082fd1275CD48b191cbCD1d/logo.png",
  },
  {
    id: "0x28137d36ad945b0c1b35f2bf90cfe6ff6cb87511",
    tokenA: "USDC",
    tokenB: "USDC",
    tokenAName: "USDC",
    tokenBName: "USDC",
    tokenATag: ".axl",
    tokenBTag: ".xc",
    version: "v4",
    tvl: "$ 1.35 M",
    volume: "$ 14.10 K",
    apr: "8.52 %",
    logoA: "https://raw.githubusercontent.com/stellaswap/assets/main/tokenlist/0xCa01a1D0993565291051daFF390892518ACfAD3A/logo.png",
    logoB: "https://raw.githubusercontent.com/stellaswap/assets/main/tokenlist/0xFFfffffF7D2B0B761Af01Ca8e25242976ac0aD7D/logo.png",
  },
  {
    id: "0xabc123456789abcdef0123456789abcdef012345",
    tokenA: "ETH",
    tokenB: "BTC",
    tokenAName: "Ethereum",
    tokenBName: "Bitcoin",
    tokenATag: ".eth",
    tokenBTag: ".btc",
    version: "v4",
    tvl: "$ 2.25 M",
    volume: "$ 350.12 K",
    apr: "9.75 %",
    logoA: "https://cryptologos.cc/logos/ethereum-eth-logo.png?v=024",
    logoB: "https://cryptologos.cc/logos/bitcoin-btc-logo.png?v=024",
  },
  {
    id: "0xdef123456789abcdef0123456789abcdef012345",
    tokenA: "SOL",
    tokenB: "USDC",
    tokenAName: "Solana",
    tokenBName: "USDC",
    tokenATag: ".sol",
    tokenBTag: ".xc",
    version: "v4",
    tvl: "$ 950 K",
    volume: "$ 98.00 K",
    apr: "11.20 %",
    logoA: "https://cryptologos.cc/logos/solana-sol-logo.png?v=024",
    logoB: "https://raw.githubusercontent.com/stellaswap/assets/main/tokenlist/0xFFfffffF7D2B0B761Af01Ca8e25242976ac0aD7D/logo.png",
  },
  {
    id: "0x12345abcdef67890abcdef1234567890abcdef12",
    tokenA: "USDT",
    tokenB: "BTC",
    tokenAName: "Tether",
    tokenBName: "Bitcoin",
    tokenATag: ".usd",
    tokenBTag: ".btc",
    version: "v4",
    tvl: "$ 3.10 M",
    volume: "$ 450.55 K",
    apr: "7.88 %",
    logoA: "https://cryptologos.cc/logos/tether-usdt-logo.png?v=024",
    logoB: "https://cryptologos.cc/logos/bitcoin-btc-logo.png?v=024",
  },
  {
    id: "0x67890abcdef12345abcdef67890abcdef123456",
    tokenA: "BNB",
    tokenB: "USDC",
    tokenAName: "Binance Coin",
    tokenBName: "USDC",
    tokenATag: ".bnb",
    tokenBTag: ".xc",
    version: "v4",
    tvl: "$ 1.75 M",
    volume: "$ 220.30 K",
    apr: "10.50 %",
    logoA: "https://cryptologos.cc/logos/binance-coin-bnb-logo.png?v=024",
    logoB: "https://raw.githubusercontent.com/stellaswap/assets/main/tokenlist/0xFFfffffF7D2B0B761Af01Ca8e25242976ac0aD7D/logo.png",
  },
];


const Eco = () => {
  return (
    <>
    <div className="w-screen py-[60px] md:py-[100px] bg-[#301747] text-white px-4 md:px-8">
      <div className="mx-auto max-w-[1200px]">

        {/* HEADER */}
        <section className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="https://stellaswap.com/images/chill_astronaut.png"
              className="h-[70px] md:h-[110px] object-contain select-none pointer-events-none"
              alt="astronaut"
            />

            <div>
              <h1 className="text-xl md:text-2xl font-bold">Top Pools</h1>
              <p className="mt-1 md:mt-2 font-light tracking-wide text-sm md:text-base">
                Provide liquidity to earn farm rewards &amp; fees
              </p>
            </div>
          </div>

          <div className="w-full md:w-auto flex justify-center md:justify-end">
            <Link
              to="/wallet"
              className="border-2 border-pink-600 font-light tracking-wider py-2 md:py-[16px] px-4 md:px-[26px] rounded-xl text-sm md:text-base"
            >
              Visit Pools
            </Link>
          </div>
        </section>

        {/* TABLE */}
        <section className="overflow-hidden mt-8">
          <div className="overflow-x-auto mt-10">
      <table className="w-full min-w-[700px] text-left">
        <thead className="text-[#7C7C7C]">
          <tr>
            <th className="w-[45%] min-w-[380px] font-light tracking-wide pb-4 pl-16">Pool</th>
            <th className="w-[20%] min-w-[140px] font-light tracking-wide pb-4 text-center">TVL</th>
            <th className="w-[20%] min-w-[100px] font-light tracking-wide pb-4 text-center">Volume</th>
            <th className="w-[15%] min-w-[140px] font-light tracking-wide pb-4 pr-16 text-right">APR</th>
          </tr>
        </thead>
        <tbody>
          {pools.map((pool) => (
            <tr key={pool.id} className="bg-[#0E1126] border-t-4 border-[#301747] hover:bg-[#1A1E3A] transition-colors">
              <td colSpan={4} className="p-0">
                <Link
                  to="/wallet"
                  className="flex items-center justify-between w-full px-16 py-4 rounded-lg"
                >
                  <div className="flex items-center gap-2">
                    <img className="w-7 h-7 rounded-full" src={pool.logoA} alt={pool.tokenA} />
                    <img className="w-7 h-7 rounded-full" src={pool.logoB} alt={pool.tokenB} />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-base tracking-wider text-[#BFBFBF]">
                      {pool.tokenA}
                      {pool.tokenATag && <span className="text-xs text-[#6A7280]">{pool.tokenATag}</span>}
                    </span>
                    <svg
                      stroke="currentColor"
                      fill="none"
                      strokeWidth="0"
                      viewBox="0 0 24 24"
                      height="16"
                      width="16"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M4.99255 12.9841C4.44027 12.9841 3.99255 13.4318 3.99255 13.9841C3.99255 14.3415 4.18004 14.6551 4.46202 14.8319L7.14964 17.5195C7.54016 17.9101 8.17333 17.9101 8.56385 17.5195C8.95438 17.129 8.95438 16.4958 8.56385 16.1053L7.44263 14.9841H14.9926C15.5448 14.9841 15.9926 14.5364 15.9926 13.9841C15.9926 13.4318 15.5448 12.9841 14.9926 12.9841L5.042 12.9841H4.99255Z"
                        fill="currentColor"
                      ></path>
                      <path
                        d="M19.0074 11.0159C19.5597 11.0159 20.0074 10.5682 20.0074 10.0159C20.0074 9.6585 19.82 9.3449 19.538 9.16807L16.8504 6.48045C16.4598 6.08993 15.8267 6.08993 15.4361 6.48045C15.0456 6.87098 15.0456 7.50414 15.4361 7.89467L16.5574 9.01589L9.00745 9.01589C8.45516 9.01589 8.00745 9.46361 8.00745 10.0159C8.00745 10.5682 8.45516 11.0159 9.00745 11.0159L18.958 11.0159H19.0074Z"
                        fill="currentColor"
                      ></path>
                    </svg>
                    <span className="text-base tracking-wider text-[#BFBFBF]">
                      {pool.tokenB}
                      {pool.tokenBTag && <span className="text-xs text-[#6A7280]">{pool.tokenBTag}</span>}
                    </span>
                  </div>
                  <span className="bg-[#2F323F] rounded-[6px] px-1.5 py-1 text-gray-400 text-xs">
                    {pool.version}
                  </span>
                  <span className="text-sm tracking-wider text-center">{pool.tvl}</span>
                  <span className="text-sm tracking-wider text-center">{pool.volume}</span>
                  <span className="text-sm tracking-wider text-right">{pool.apr}</span>
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
        </section>

      </div>
    </div>
    

     <div className="w-screen py-[60px] bg-[url('https://stellaswap.com/images/background_stdot.png')] bg-cover bg-top text-white">
      <div className="container mx-auto">
        {/* Hero Section */}
        <section className="flex flex-col items-center gap-2 text-center">
          <img className="w-[60px] bg-white rounded-full" src="https://stellaswap.com/logos/dot.png" alt="DOT Logo" />
          <h1 className="mt-3 text-3xl font-bold tracking-wide">Liquid Polkadot Staking</h1>
          <p className="text-lg font-light tracking-wider">
            Stake your DOT to receive rewards daily & use your stDOT across DeFi
          </p>
        </section>

        {/* Features Section */}
        <section className="grid grid-cols-1 mt-20 md:grid-cols-3 gap-y-8 max-w-[1000px] mx-auto">
          <div className="flex flex-col items-center">
            <img className="h-[44px]" src="https://stellaswap.com/icons/earn.png" alt="Earn Rewards" />
            <p className="mt-2 text-lg tracking-wider font-extralight">Earn Staking Rewards</p>
          </div>

          <div className="flex flex-col items-center">
            <img className="h-[44px]" src="https://stellaswap.com/icons/liquidate.png" alt="Liquidate" />
            <p className="mt-2 text-lg tracking-wider font-extralight">Liquidate Anytime</p>
          </div>

          <div className="flex flex-col items-center">
            <img className="h-[44px]" src="https://stellaswap.com/icons/stake.png" alt="Stake" />
            <p className="mt-2 text-lg tracking-wider font-extralight">Stake DeFi Yields</p>
          </div>

          {/* Divider */}
          <div className="border-[1px] border-white border-opacity-30 col-span-full"></div>

          {/* Stats Section */}
          <div className="flex flex-col items-center">
            <p className="text-lg font-light tracking-wider">Staked Amount</p>
            <h2 className="mt-2 text-lg font-extrabold tracking-wider lg:text-xl">382.32 K DOT.xc</h2>
            <p className="mt-2 text-lg font-light tracking-wider">$ 1,044,710</p>
          </div>

          <div className="flex flex-col items-center">
            <p className="text-lg font-light tracking-wider">APR</p>
            <h2 className="mt-2 text-lg font-extrabold tracking-wider lg:mt-3 lg:text-xl">18.4%</h2>
          </div>

          <div className="flex flex-col items-center">
            <p className="text-lg font-light tracking-wider">Market Cap</p>
            <h2 className="mt-2 text-lg font-extrabold tracking-wider lg:mt-3 lg:text-xl">$ 1,340,228</h2>
          </div>
        </section>

        {/* Call to Action Section */}
        <section className="flex flex-col items-center gap-4 mt-16">
          <Link
            to="/wallet"
            className="btn btn-stella text-sm tracking-wider py-[16px] px-[28px] rounded-xl"
          >
            Stake DOT
          </Link>
          <p className="flex items-center gap-2 mt-2 ml-3 text-base tracking-wider pointer-events-none select-none">
            <span>Full EVM Support</span>
            <img className="h-[26px]" src="https://stellaswap.com/logos/metamask.svg" alt="MetaMask" />
          </p>
        </section>
      </div>
    </div>
    
    </>
  );
};

export default Eco;
