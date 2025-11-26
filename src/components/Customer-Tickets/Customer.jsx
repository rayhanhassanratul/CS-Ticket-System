import React, { useEffect, useState } from "react";
import calenderImg from "../../assets/calender.png";
import openBtn from "../../assets/openBtn.png";
import progressBtn from "../../assets/progressBtn.png";
import Banner from "../Banner";
import { toast } from "react-toastify";

const Customer = () => {
  const [allTickets, setAllTickets] = useState([]);
  const [inProgress, setInProgress] = useState([]);
  const [resolved, setResolved] = useState([]);

  useEffect(() => {
    fetch(`data.json`)
      .then((res) => res.json())
      .then((data) => setAllTickets(data));
  }, []);

  const handleAddToTask = (tic) => {
    if (inProgress.find((t) => t.id === tic.id)) {
      toast.warning("This Ticket is  Already Added In Progress");
      return;
    }
    toast.success("Added in Progress");
    setInProgress((prev) => [...prev, tic]);
  };

  const handleComplete = (ticket) => {
    setInProgress((prev) => prev.filter((remove) => remove.id !== ticket.id));
    setResolved((prev) => [...prev, ticket]);
    setAllTickets((prev) =>
      prev.filter((removeCard) => removeCard.id !== ticket.id)
    );
    toast.success("Ticket Resolved");
  };

  const countInProgress = () => inProgress.length;
  const countResolved = () => resolved.length;

  return (
    <>
      <Banner
        countInProgress={countInProgress()}
        countResolved={countResolved()}
      ></Banner>
      <div className=" flex flex-col md:flex-row gap-5 px-4 sm:px-6 md:px-8 lg:px-16 xl:px-20 2xl:px-24 w-full bg-[#F5F5F5] pb-20 pt-12 md:pt-0 ">
        <div className=" w-full md:w-[82%] ">
          <h1 className="font-semibold text-2xl ml-3 pb-7">Customer Tickets</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
            {allTickets.map((ticket) => (
              <div
                onClick={() => handleAddToTask(ticket)}
                key={ticket.id}
                className="rounded-2xl bg-white p-5 shadow-md cursor-pointer"
              >
                <div className="flex justify-between items-center">
                  <h2 className="font-semibold text-[18px]">{ticket.title}</h2>
                  <button
                    className={`flex items-center justify-center flex-shrink-0 gap-1 sm:gap-2 py-1 px-2 sm:px-4 rounded-xl text-xs sm:text-sm md:text-base whitespace-nowrap ${
                      ticket.status === "Open" ? "bg-[#B9F8CF]" : "bg-[#F8F3B9]"
                    }`}
                  >
                    <img
                      src={ticket.status === "Open" ? openBtn : progressBtn}
                      alt=""
                      className="w-3 h-3 sm:w-4 sm:h-4"
                    />
                    <span>{ticket.status}</span>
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
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <img
                      src={calenderImg}
                      alt=""
                      className="w-3 h-3 sm:w-4 sm:h-4"
                    />
                    <p className="text-gray-400 text-xs sm:text-sm truncate max-w-[80px] sm:max-w-[120px]">
                      {ticket.createdAt}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className=" bg-[#F5F5F5] pt-7 ">
          <div className="">
            <h1 className="font-bold text-2xl ">Task Status</h1>
            {inProgress.length > 0 ? (
              inProgress.map((ti) => (
                <div className="w-auto md:w-[360px] h-[115px] flex flex-col bg-white rounded-md p-3 mt-3  ">
                  <h2 className="mb-3">{ti.title} </h2>
                  <button
                    onClick={() => handleComplete(ti)}
                    className="btn  bg-[#02A53B] text-white"
                  >
                    Complete
                  </button>
                </div>
              ))
            ) : (
              <div className="text-gray-400">
                Select a ticket to add to Task Status
              </div>
            )}
          </div>
          <div className="mt-6 ">
            <h1 className="font-bold text-2xl">Resolved Task</h1>
            {resolved.length > 0 ? (
              resolved.map((ti) => (
                <div className="bg-[#E0E7FF] px-4 py-2 rounded-xl mt-3">
                  <h2>{ti.title} </h2>
                </div>
              ))
            ) : (
              <div className="text-gray-400">Incorrect Billing Address</div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Customer;
