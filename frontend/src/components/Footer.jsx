import React from "react";

const Footer = () => {
  return (
    <div className="bg-slate-950 text-white flex flex-col justify-center items-center w-full">
        <div className="logo flex justify-center items-center font-bold text-white text-2xl">
          <img className=" h-6" src="/icons/favicon.png" alt="" />
          <span className="text-teal-600">&lt;</span>
          <span>Pass</span> 
          <span className="text-teal-600">Wallet/&gt;</span>
        </div> 
      <div>Created by Mr. developer</div>
    </div>
  );
};

export default Footer;
