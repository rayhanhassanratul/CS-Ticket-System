import React from "react";

const Banner = () => {
  return (
    <>
      <div className="flex justify-center items-center gap-6 bg-[#F5F5F5]">
        <div className="border-2 border-red-500 h-14 my-16">
          <h1>In Progress</h1>
          <p>0</p>
        </div>
        <div className="border-2 border-green-600 h-14 my-16">
          <h1>Resolve</h1>
          <p>0</p>
        </div>
      </div>
    </>
  );
};

export default Banner;
