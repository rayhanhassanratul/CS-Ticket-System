import React from "react";
import fb from "../assets/Facebook.png";
import linkdin from "../assets/linkdin.png";
import x from "../assets/x.png";
import mail from "../assets/mail.png";

const Footer = () => {
  return (
    <>
      <footer className=" w-full">
        <div className="footer sm:footer-horizontal bg-neutral text-neutral-content  justify-between px-4 sm:px-6 md:px-8 lg:px-16 xl:px-20 2xl:px-24 py-16">
          {" "}
          <nav>
            <h1 className="text-2xl">CS — Ticket System</h1>
            <p className="text-gray-400">
              Lorem Ipsum is simply dummy text of the <br /> printing and
              typesetting industry. Lorem <br /> Ipsum has been the industry's
              standard <br /> dummy text ever since the 1500s, when an <br />
              unknown printer took a galley of type and <br /> scrambled it to
              make a type specimen book.
            </p>
          </nav>
          <nav>
            <h6 className="text-2xl">Company</h6>
            <a className="link link-hover text-gray-400">About us</a>
            <a className="link link-hover text-gray-400">Our Mission</a>
            <a className="link link-hover text-gray-400">Contact Saled</a>
          </nav>
          <nav>
            <h6 className="text-2xl">Service</h6>
            <a className="link link-hover text-gray-400">Products & Services</a>
            <a className="link link-hover text-gray-400">Customer Stories</a>
            <a className="link link-hover text-gray-400">Download Apps</a>
          </nav>
          <nav>
            <h6 className="text-2xl">Information</h6>

            <a className="link link-hover text-gray-400">Privacy policy</a>
            <a className="link link-hover text-gray-400 ">Terms & Conditions</a>
            <a className="link link-hover text-gray-400">Join Us</a>
          </nav>
          <nav>
            <h6 className="text-2xl">Social Links</h6>
            <div className="flex flex-col gap-3">
              <a className="link link-hover text-gray-400 flex gap-2">
                {" "}
                <img src={x} alt="" />
                @CS — Ticket System
              </a>
              <a className="link link-hover text-gray-400 flex gap-2">
                {" "}
                <img src={linkdin} alt="" />
                @CS — Ticket System
              </a>
              <a className="link link-hover text-gray-400 flex gap-2">
                {" "}
                <img src={fb} alt="" />
                @CS — Ticket System
              </a>
              <a className="link link-hover text-gray-400 flex gap-2 ">
                {" "}
                <img src={mail} alt="" />
                support@cst.com
              </a>
            </div>
          </nav>
        </div>

        <div className="footer sm:footer-horizontal footer-center bg-black  p-4 text-white border-t-2 border-gray-800 ">
          <aside className=" ">
            <p>© 2025 CS — Ticket System. All rights reserved</p>
          </aside>
        </div>
      </footer>
    </>
  );
};

export default Footer;
