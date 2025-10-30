import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-slate-950 text-white">
      <div className="mx-auto flex justify-between items-center px-3 md:px-40 py-5 h-14">

        <div className="logo flex items-center justify-center font-bold text-white text-2xl">
          <img className=" h-7" src="/icons/favicon.png" alt="" />
          <span className="text-teal-600">&lt;</span>
          <span>Pass</span> 
          <span className="text-teal-600">Wallet/&gt;</span>
        </div>

        {/* <ul>
          <li className="flex gap-4">
            <a className="hover:font-bold" href="/">Home</a>
            <a className="hover:font-bold" href="#">About</a>
            <a className="hover:font-bold" href="#">Contact</a>
          </li>
        </ul> */}

        <button className="text-white bg-teal-500 my-4 px-1 rounded-full flex gap-2 items-center justify-center ring-1 ring-white">
          <img className="w-10 p-1" src="/icons/github.png" alt="github" />
          <span className="font-bold px-1">Github</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
