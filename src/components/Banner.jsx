import React from "react";
import victorImg from "../assets/vector1.png";

const Banner = ({ countInProgress, countResolved }) => {
  return (
    <>
      <div className=" flex flex-col md:flex-row justify-center items-center gap-6 bg-[#F5F5F5]">
        <div className="relative bg-gradient-to-r from-[#632EE3] to-[#9F62F2] w-full md:w-[608px] h-[200px] my-16 flex flex-col justify-center items-center rounded-[8px] overflow-hidden">
          <h1 className="text-white font-semibold text-2xl">In Progress</h1>
          <p className="text-[60px] font-bold text-white">{countInProgress} </p>

          {/* left victor */}
          <img
            src={victorImg}
            alt=""
            className="absolute left-0 bottom-0 h-full transform scale-x-100 opacity-100"
          />

          {/* right victor */}
          <img
            src={victorImg}
            alt=""
            className="absolute right-0 top-0 h-full scale-x-[-1] opacity-100"
          />
        </div>

        <div className="relative bg-gradient-to-r from-[#54CF68] to-[#00827A] w-full md:w-[608px]  h-[200px] my-16 flex flex-col justify-center items-center rounded-[8px]">
          <h1 className="text-white font-semibold text-2xl">Resolve</h1>
          <p className="text-[60px] font-bold text-white">{countResolved} </p>
          {/* left victor */}
          <img
            src={victorImg}
            alt=""
            className="absolute left-0 bottom-0 h-full transform scale-x-100 opacity-100"
          />

          {/* right victor */}
          <img
            src={victorImg}
            alt=""
            className="absolute right-0 top-0 h-full scale-x-[-1] opacity-100"
          />
        </div>
      </div>
    </>
  );
};

export default Banner;
