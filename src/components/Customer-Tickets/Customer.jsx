import React, { useEffect, useState } from "react";
import calenderImg from "../../assets/calender.png";
import openBtn from "../../assets/openBtn.png";
import progressBtn from "../../assets/progressBtn.png";

const Customer = () => {
  const [allTickets, setAllTickets] = useState([]);
  useEffect(() => {
    fetch(`data.json`)
      .then((res) => res.json())
      .then((data) => setAllTickets(data));
  }, []);

  return (
    <>
      <div className=" flex flex-col md:flex-row">
        <div className="container mx-auto p-7 bg-[#F5F5F5]  ">
          <h1 className="font-semibold text-2xl ml-3 pb-7">Customer Tickets</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 shadow-md">
            {allTickets.map((ticket) => (
              <div
                key={ticket.id}
                className="rounded-2xl bg-white p-5 shadow-md"
              >
                <div className="flex justify-between items-center">
                  <h2 className="font-semibold text-[18px]">{ticket.title}</h2>
                  <button
                    className={`flex items-center gap-2 py-1 px-3 rounded-2xl ${
                      ticket.status === "Open" ? "bg-[#B9F8CF]" : "bg-[#F8F3B9]"
                    }`}
                  >
                    <img
                      src={ticket.status === "Open" ? openBtn : progressBtn}
                      alt=""
                    />
                    {ticket.status}
                  </button>
                </div>
                <p className="text-gray-400 font-[15px]">
                  {ticket.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <p className="text-gray-400">#{ticket.id}</p>
                    <p className="text-[#F83044] font-semibold">
                      {ticket.priority}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="text-gray-400">{ticket.Customer}</p>
                    <div className="flex items-center gap-1">
                      <img src={calenderImg} alt="" />
                      <p className="text-gray-400">{ticket.createdAt}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="p-6 bg-[#F5F5F5] pt-7">
          <div>
            <h1 className="font-bold text-2xl">Task Status</h1>
            <p className="text-gray-400">
              Select a ticket to add to Task Status
            </p>
          </div>
          <div className="mt-6">
            <h1 className="font-bold text-2xl">Resolved Task</h1>
            <p className="text-gray-400">No resolved tasks yet.</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Customer;
