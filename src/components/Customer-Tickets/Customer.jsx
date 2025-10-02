import React, { useEffect, useState } from "react";
import calenderImg from "../../assets/calender.png";

const Customer = () => {
  const [allTickets, setAllTickets] = useState([]);
  useEffect(() => {
    fetch(`data.json`)
      .then((res) => res.json())
      .then((data) => setAllTickets(data));
  }, []);

  return (
    <>
      <div className="flex-col md:flex">
        <div className="container mx-auto p-7 bg-[#F5F5F5]">
          <h1 className="font-semibold text-2xl">Customer Tickets</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {allTickets.map((ticket) => (
              <div key={ticket.id} className="rounded-2xl bg-white p-5">
                <div className="flex justify-between items-center">
                  <h2>{ticket.title}</h2>
                  <button>{ticket.status}</button>
                </div>
                <p>{ticket.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <p>{ticket.id}</p>
                    <p>{ticket.priority}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <p>{ticket.Customer}</p>
                    <div className="flex items-center gap-1">
                      <img src={calenderImg} alt="" />
                      <p>{ticket.createdAt}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div>
            <h1 className="font-bold text-2xl">Task Status</h1>
            <p>Select a ticket to add to Task Status</p>
          </div>
          <div className="mt-6">
            <h1 className="font-bold text-2xl">Resolved Task</h1>
            <p>No resolved tasks yet.</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Customer;
