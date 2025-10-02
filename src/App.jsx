import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Banner from "./components/Banner";
import Customer from "./components/Customer-Tickets/Customer";

const App = () => {
  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>
      <Customer></Customer>
      <Footer></Footer>
    </>
  );
};

export default App;
