import React from "react";
import logo1 from "../assests/SRwhite.png";
import Header from "./Header";

const Home = () => {
  return (
    <>
      <Header />
      <div className="bg-black bg-opacity-85 h-screen w-[90%] mx-auto my-5">
        <img
          src={logo1}
          alt="SR Construction"
          className="w-8/12 mx-auto py-16"
        />
      </div>
    </>
  );
};

export default Home;
