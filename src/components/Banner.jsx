import React from "react";
import victorImg from "../assets/vector1.png";

const Banner = ({ countInProgress, countResolved }) => {
  return (
    <>
      <div className="flex flex-col md:flex-row justify-center items-center gap-6 bg-[#F5F5F5] px-4 md:px-0">
        {/* In Progress Card */}
        <div className="relative bg-gradient-to-r from-[#632EE3] to-[#9F62F2] w-full md:w-[608px] h-[160px] sm:h-[180px] md:h-[200px] my-8 sm:my-12 flex flex-col justify-center items-center rounded-[8px] overflow-hidden">
          <h1 className="text-white font-semibold text-lg sm:text-xl md:text-2xl">
            In Progress
          </h1>
          <p className="text-[40px] sm:text-[50px] md:text-[60px] font-bold text-white">
            {countInProgress}
          </p>

          {/* left vector */}
          <img
            src={victorImg}
            alt=""
            className="absolute left-0 bottom-0 h-full transform scale-x-100 opacity-80"
          />

          {/* right vector */}
          <img
            src={victorImg}
            alt=""
            className="absolute right-0 top-0 h-full scale-x-[-1] opacity-80"
          />
        </div>

        {/* Resolve Card */}
        <div className="relative bg-gradient-to-r from-[#54CF68] to-[#00827A] w-full md:w-[608px] h-[160px] sm:h-[180px] md:h-[200px] my-8 sm:my-12 flex flex-col justify-center items-center rounded-[8px] overflow-hidden">
          <h1 className="text-white font-semibold text-lg sm:text-xl md:text-2xl">
            Resolve
          </h1>
          <p className="text-[40px] sm:text-[50px] md:text-[60px] font-bold text-white">
            {countResolved}
          </p>

          {/* left vector */}
          <img
            src={victorImg}
            alt=""
            className="absolute left-0 bottom-0 h-full transform scale-x-100 opacity-80"
          />

          {/* right vector */}
          <img
            src={victorImg}
            alt=""
            className="absolute right-0 top-0 h-full scale-x-[-1] opacity-80"
          />
        </div>
      </div>
    </>
  );
};

export default Banner;
